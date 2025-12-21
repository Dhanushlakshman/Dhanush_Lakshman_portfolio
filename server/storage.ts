import { type User, type InsertUser, type ContactSubmission, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Ensure environment variables are loaded
dotenv.config();

// Email configuration - using environment variables for security
const createEmailTransporter = () => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  
  if (!emailUser || !emailPass) {
    console.error('❌ EMAIL_USER and EMAIL_PASS must be set in environment variables');
    console.log('💡 Please check your .env file and ensure:');
    console.log('1. EMAIL_USER=your-gmail@gmail.com');
    console.log('2. EMAIL_PASS=your-16-character-app-password');
    return null;
  }
  
  console.log(`📧 Initializing email service for: ${emailUser}`);
  
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass, // Must be Gmail App Password
    },
    // Additional configuration for better reliability on hosting platforms
    pool: true,
    maxConnections: 1,
    rateDelta: 20000,
    rateLimit: 5,
  });
};

const transporter = createEmailTransporter();

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactSubmission(insertContact: InsertContact): Promise<ContactSubmission> {
    const id = randomUUID();
    const contactSubmission: ContactSubmission = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, contactSubmission);

    // Send email notification
    if (!transporter) {
      console.error('❌ Email transporter not initialized - skipping email notification');
      return contactSubmission;
    }
    
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Contact Form Submission: ${insertContact.subject}`,
        text: `
          Name: ${insertContact.name}
          Email: ${insertContact.email}
          Subject: ${insertContact.subject}
          Message: ${insertContact.message}
        `,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${insertContact.name}</p>
          <p><strong>Email:</strong> ${insertContact.email}</p>
          <p><strong>Subject:</strong> ${insertContact.subject}</p>
          <p><strong>Message:</strong> ${insertContact.message}</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log('✅ Email sent successfully for contact submission:', id);
    } catch (error) {
      console.error('❌ Error sending email:', error);
      
      if (error && typeof error === 'object' && 'code' in error) {
        console.error('📧 SMTP Error details:', {
          code: error.code,
          command: ('command' in error) ? error.command : 'unknown',
          response: ('response' in error) ? error.response : 'no response'
        });
        
        if (error.code === 'EAUTH' || error.code === 'EENVELOPE') {
          console.log('💡 Gmail Authentication failed. Please check:');
          console.log('1. EMAIL_USER is correct Gmail address (check for typos)');
          console.log('2. EMAIL_PASS is Gmail App Password (16 characters, not regular password)');
          console.log('3. 2-Factor Authentication is enabled on your Google Account');
          console.log('4. Go to https://myaccount.google.com/apppasswords to generate App Password');
          console.log('5. Make sure "Less secure app access" is disabled (use App Passwords instead)');
        }
        
        if (error.code === 'ECONNECTION') {
          console.log('💡 Connection failed. Check your internet connection and Gmail SMTP access.');
        }
      }
      
      // Don't fail the contact submission if email fails
    }

    return contactSubmission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
