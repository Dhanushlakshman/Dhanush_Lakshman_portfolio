import { Router, type Request, type Response } from "express";
import nodemailer from "nodemailer";
import { z } from "zod";

const router = Router();

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().email("Invalid email format"),
  subject: z.string().min(1, "Subject is required").max(200, "Subject too long"),
  message: z.string().min(1, "Message is required").max(2000, "Message too long"),
});

// SMTP Configuration optimized for Render.com deployment
const createTransporter = () => {
  // Ensure environment variables are properly loaded
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.error("❌ EMAIL_USER and EMAIL_PASS environment variables are required");
    throw new Error("Email configuration missing");
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass, // Should be Gmail App Password
    },
    // Additional configuration for better reliability on Render.com
    pool: true,
    maxConnections: 1,
    rateDelta: 20000,
    rateLimit: 5,
  });
};

// Initialize transporter
let transporter: nodemailer.Transporter;
try {
  transporter = createTransporter();
  console.log(`📧 Email configured for: ${process.env.EMAIL_USER}`);
} catch (error) {
  console.error("❌ Failed to initialize email transporter:", error);
}

// Contact form submission endpoint
router.post("/contact", async (req: Request, res: Response) => {
  try {
    // Validate request body
    const contactData = contactSchema.parse(req.body);
    console.log("📩 Received contact submission from:", contactData.email);

    // Check if transporter is available
    if (!transporter) {
      console.error("❌ Email transporter not initialized");
      return res.status(500).json({ 
        success: false, 
        error: "Email service unavailable" 
      });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: `Portfolio Contact: ${contactData.subject}`,
      text: `
New contact form submission:

Name: ${contactData.name}
Email: ${contactData.email}
Subject: ${contactData.subject}

Message:
${contactData.message}
      `.trim(),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Portfolio Contact Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${contactData.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${contactData.email}">${contactData.email}</a></p>
            <p><strong>Subject:</strong> ${contactData.subject}</p>
          </div>
          <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h3 style="color: #333; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; color: #555;">${contactData.message.replace(/\n/g, '<br>')}</p>
          </div>
          <div style="margin-top: 20px; padding: 10px; background: #e8f4f8; border-radius: 4px;">
            <small style="color: #666;">This message was sent from your portfolio contact form.</small>
          </div>
        </div>
      `,
      replyTo: contactData.email, // Allow easy reply to the sender
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully");

    // Return success response
    res.json({ 
      success: true, 
      message: "Message sent successfully" 
    });

  } catch (error) {
    console.error("❌ Error processing contact form:", error);

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: "Invalid input data",
        details: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }

    // Log specific email errors for debugging
    if (error && typeof error === 'object' && 'code' in error) {
      console.error("📧 SMTP Error details:", {
        code: error.code,
        command: ('command' in error) ? error.command : 'unknown',
        response: ('response' in error) ? error.response : 'no response'
      });

      // Provide helpful error messages based on common SMTP issues
      if (error.code === 'EAUTH') {
        console.log("💡 Authentication failed. Please check:");
        console.log("1. EMAIL_USER is correct Gmail address");
        console.log("2. EMAIL_PASS is Gmail App Password (not regular password)");
        console.log("3. 2-Factor Authentication is enabled on Gmail");
      }
    }

    res.status(500).json({ 
      success: false, 
      error: "Failed to send message. Please try again later." 
    });
  }
});

// Health check for email service
router.get("/contact/health", async (req: Request, res: Response) => {
  try {
    if (!transporter) {
      return res.status(503).json({ 
        status: "error", 
        message: "Email service not configured" 
      });
    }

    // Verify SMTP connection
    await transporter.verify();
    res.json({ 
      status: "ok", 
      message: "Email service is operational",
      emailUser: process.env.EMAIL_USER 
    });
  } catch (error) {
    console.error("❌ Email service health check failed:", error);
    res.status(503).json({ 
      status: "error", 
      message: "Email service verification failed" 
    });
  }
});

export { router as contactRouter };