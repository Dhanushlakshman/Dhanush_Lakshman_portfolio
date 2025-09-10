# Portfolio Project - Frontend & Backend Separation

This project has been restructured into two separate applications for proper deployment:

## 📁 Project Structure

```
portfolio/
├── frontend-portfolio/     # React app for Netlify
├── backend-api/           # Express API for Railway/Render
└── README.md
```

## 🚀 Frontend Portfolio (Netlify)

### Features
- React + TypeScript + Vite
- Tailwind CSS styling
- Contact form with validation
- Netlify Forms integration
- Responsive design

### Setup
```bash
cd frontend-portfolio
npm install
npm run dev
```

### Deploy to Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Environment variables (if using external API):
   - `VITE_API_URL`: Your backend API URL

## 🔧 Backend API (Railway/Render)

### Features
- Express + TypeScript
- Contact form API endpoint
- Email sending with Nodemailer
- CORS enabled
- Input validation with Zod

### Setup
```bash
cd backend-api
npm install
cp .env.example .env
# Edit .env with your email credentials
npm run dev
```

### Environment Variables
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
FRONTEND_URL=https://your-portfolio.netlify.app
PORT=5000
```

### Deploy to Railway
1. Install Railway CLI: `npm i -g @railway/cli`
2. Login: `railway login`
3. Deploy: `railway up`

### Deploy to Render
1. Connect GitHub repository
2. Build command: `npm install && npm run build`
3. Start command: `npm start`
4. Add environment variables

## 📧 Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication
2. Generate App Password
3. Use App Password in `EMAIL_PASS`

## 🔗 Connecting Frontend to Backend

### Option 1: Netlify Forms (Recommended for simple use)
- Forms automatically work with Netlify
- No backend needed
- Limited functionality

### Option 2: External Backend API
- Update `VITE_API_URL` in frontend
- More control and features
- Requires backend hosting

## 🚀 Deployment Steps

### 1. Deploy Backend First
```bash
cd backend-api
# Deploy to Railway/Render
# Get your API URL
```

### 2. Deploy Frontend
```bash
cd frontend-portfolio
# Update API URL if using external backend
# Deploy to Netlify
```

### 3. Test
- Test contact form
- Verify emails are received
- Check API endpoints

## 📱 Benefits of This Structure

✅ **Frontend**: Can deploy to Netlify (free hosting)
✅ **Backend**: Can deploy to Railway/Render (free tiers)
✅ **Scalability**: Easy to scale each part independently
✅ **Maintenance**: Clear separation of concerns
✅ **Cost**: Free hosting for both parts

## 🛠️ Development

### Frontend Development
```bash
cd frontend-portfolio
npm run dev
# Runs on http://localhost:3000
```

### Backend Development
```bash
cd backend-api
npm run dev
# Runs on http://localhost:5000
```

## 📞 Support

If you encounter issues:
1. Check environment variables
2. Verify Gmail App Password
3. Check CORS settings
4. Review deployment logs


