# API Monitoring Frontend

React dashboard for monitoring API health status, response times, and viewing logs.

## Features

- **Dashboard**: Real-time API status with 🟢/🔴 indicators
- **Response Time Tracking**: Visual display of latency metrics
- **Add API Form**: Simple interface to add APIs to monitor
- **Logs View**: Filterable history of all checks
- **Auto-refresh**: Dashboard updates every 30 seconds

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx      # Main dashboard with API cards
│   ├── Dashboard.css
│   ├── ApiForm.tsx        # Add API form
│   ├── ApiForm.css
│   ├── LogsView.tsx       # Logs table with filtering
│   └── LogsView.css
├── App.tsx                # Main app with navigation
├── App.css
├── index.tsx              # React entry point
└── ...
```

## Installation

```bash
npm install
```

## Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env.local`:
```
# For local development
REACT_APP_API_URL=http://localhost:3001

# For production (after backend deployment)
REACT_APP_API_URL=https://your-render-backend.onrender.com
```

## Running the App

```bash
# Development
npm start

# Production build
npm run build
```

## Pages

### Dashboard (`/`)
- Grid of API status cards
- Shows: Name, URL, Status (UP/DOWN), Response Time, Last Check
- Actions: Check Now, Delete API

### Add API (`/add-api`)
- Form fields: Name, URL, Check Interval
- Validation and success/error messages

### Logs (`/logs`)
- Table with all check history
- Filter: All, Success, Failed
- Shows: API name, status, response time, status code, timestamp, errors

## Deployment (Vercel)

1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variable:
   - `REACT_APP_API_URL` = your Render backend URL
4. Deploy!

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Axios** - HTTP client
- **CSS** - Styling (no external UI library)
