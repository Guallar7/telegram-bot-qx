# Telegram Bot QX

A Telegram bot that logs received messages to the console.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update `.env` with your bot token:
     - `TELEGRAM_TOKEN`: Your bot token from @BotFather

## Development

Run the bot locally:
```bash
npm start
```

## Deployment to Railway

### Prerequisites
- GitHub account
- Railway account (sign up at railway.app)

### Steps

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin your-github-repo-url
   git push -u origin main
   ```

2. **Deploy on Railway**:
   - Go to [Railway](https://railway.app)
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway will automatically detect the Node.js project

3. **Set Environment Variables**:
   - In Railway dashboard, go to your project
   - Navigate to "Variables" tab
   - Add: `TELEGRAM_TOKEN` with your bot token value
   - Railway automatically provides `PORT` variable

4. **Deploy**:
   - Railway will automatically build and deploy
   - Your bot will be running 24/7 on Railway's servers

### Auto-Deployment
Railway automatically redeploys when you push changes to your connected GitHub branch.

## Features

- ✅ Receives and logs text messages to console
- ✅ Handles photos and documents (logs metadata)
- ✅ Includes sender information and timestamps
- ✅ Error handling and user feedback
- ✅ Ready for Railway deployment

## Commands

- `/start` - Welcome message
- `/help` - Show help information