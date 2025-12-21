# Portfolio SMTP Configuration for Render.com

This document provides step-by-step instructions for deploying your portfolio with proper SMTP configuration on Render.com.

## 🚀 Fixed SMTP Issues

The following issues have been resolved:
- ✅ Removed hardcoded email credentials
- ✅ Added proper environment variable handling
- ✅ Optimized SMTP configuration for Render.com
- ✅ Added connection pooling and rate limiting
- ✅ Enhanced error handling and debugging

## 📧 Email Configuration Setup

### Step 1: Gmail App Password Setup

1. **Enable 2-Factor Authentication** on your Google Account
2. Go to **Google Account Settings** > **Security** > **App passwords**
3. Generate a password for **"Mail"** on **"Other"** device
4. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 2: Environment Variables for Render.com

In your Render.com dashboard, set these environment variables:

```
EMAIL_USER=your-gmail-address@gmail.com
EMAIL_PASS=your-16-character-app-password
FRONTEND_URL=https://your-frontend-domain.netlify.app
PORT=5000
NODE_ENV=production
```

**Important**: Use the Gmail App Password, NOT your regular Gmail password!

## 🏗️ Deployment Guide

### Backend Deployment (Render.com)

1. **Connect your GitHub repository** to Render.com
2. **Configure build settings**:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Node Version: 18+ (recommended)

3. **Set environment variables** in Render dashboard:
   - `EMAIL_USER`: Your Gmail address
   - `EMAIL_PASS`: Your Gmail App Password (16 characters)
   - `FRONTEND_URL`: Your deployed frontend URL
   - `PORT`: 5000 (optional, Render provides this)

4. **Deploy**: Render will automatically build and deploy your backend

### Frontend Deployment (Netlify)

1. Set the backend API URL in your frontend environment:
   ```
   VITE_API_URL=https://your-backend.onrender.com
   ```

2. Deploy your frontend to Netlify

## 🔧 Backend Structure

The portfolio now has a clean backend-api structure:

```
backend-api/
├── src/
│   ├── index.ts           # Main server file
│   └── routes/
│       └── contact.ts     # Optimized contact route with SMTP
├── package.json
├── tsconfig.json
└── .env.example          # Environment variables template
```

## 🧪 Testing SMTP Configuration

### Health Check Endpoint

Test your email configuration:
```
GET https://your-backend.onrender.com/api/contact/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "Email service is operational",
  "emailUser": "your-email@gmail.com"
}
```

### Contact Form Testing

Test the contact form:
```
POST https://your-backend.onrender.com/api/contact

{
  "name": "Test User",
  "email": "test@example.com", 
  "subject": "Test Message",
  "message": "This is a test message"
}
```

## 🐛 Troubleshooting

### Common SMTP Errors

1. **Authentication Failed (EAUTH)**
   - ✅ Verify EMAIL_USER is correct Gmail address
   - ✅ Verify EMAIL_PASS is App Password (not regular password)
   - ✅ Ensure 2FA is enabled on Gmail

2. **Connection Timeout**
   - ✅ Check if Render.com has network restrictions
   - ✅ Verify Gmail SMTP access is not blocked

3. **Environment Variables Not Loading**
   - ✅ Check Render.com dashboard environment variables
   - ✅ Restart the Render.com service after setting variables
   - ✅ Ensure variable names match exactly

### Debug Console Output

The backend provides detailed logging:
- ✅ Server startup with port and CORS configuration
- ✅ Email service status and configuration
- ✅ Detailed SMTP error messages with solutions
- ✅ Success confirmations for sent emails

## 📝 Key Features

### Enhanced SMTP Configuration
- **Connection Pooling**: Improved reliability for hosting platforms
- **Rate Limiting**: Prevents hitting Gmail's sending limits
- **Error Handling**: Detailed error messages and debugging guidance
- **Health Checks**: Built-in endpoint to verify email service status

### Security Improvements
- **No Hardcoded Credentials**: All sensitive data uses environment variables
- **Environment Variable Validation**: Proper checks for required variables
- **CORS Configuration**: Properly configured for your frontend domain

### Render.com Optimizations
- **Connection Management**: Optimized for serverless/container environments
- **Resource Efficiency**: Reduced connection overhead
- **Deployment Ready**: Proper TypeScript compilation and module handling

## ✅ Success Indicators

Your SMTP configuration is working correctly when:

1. ✅ Backend starts without email configuration warnings
2. ✅ Health check endpoint returns "ok" status
3. ✅ Contact form submissions return success responses
4. ✅ Emails arrive in your Gmail inbox
5. ✅ No EAUTH or connection errors in logs

Your portfolio is now ready for production deployment on Render.com with reliable email functionality!