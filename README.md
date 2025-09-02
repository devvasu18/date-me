# Date Me - Full Stack Dating Website

A modern dating website built with Next.js frontend and Nest.js backend, featuring real-time chat, guest user conversion, and a beautiful romantic UI.

## Features

- 🎨 **Beautiful Landing Page** - Romantic theme with soft gradients and modern design
- 👥 **Discover Page** - Browse dummy user profiles with photos and bios
- 💬 **Real-time Chat** - Full chat interface with message history
- 👤 **Guest System** - Automatic guest ID generation with conversion to real accounts
- 🔐 **Authentication** - Secure login/signup with JWT tokens and database validation
- 📱 **Responsive Design** - Works perfectly on all devices
- 🗄️ **MongoDB Integration** - Persistent data storage for users and chats

## Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, TypeScript
- **Backend**: Nest.js, MongoDB, Socket.io, JWT
- **Styling**: Tailwind CSS with romantic color palette
- **Authentication**: JWT tokens with bcrypt password hashing

## Quick Start

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Start both frontend and backend:**
   ```bash
   npm run dev
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## Project Structure

```
date-me/
├── frontend/          # Next.js application
├── backend/           # Nest.js API server
├── package.json       # Root package.json with scripts
└── README.md         # This file
```

## Development

- Frontend runs on port 3000
- Backend runs on port 3001
- MongoDB connection string is configured in backend (replace with your own)

## Features in Detail

### Landing Page
- Clean, modern design with romantic theme
- Soft gradients and heart-themed background
- Feature highlights and call-to-action

### Discover Page
- Grid of user profile cards
- Automatic guest ID generation
- Direct chat initiation

### Chat System
- Real-time messaging with Socket.io
- Message history persistence
- User-friendly chat interface

### Guest Conversion
- Seamless conversion from guest to registered user
- Preserved chat history
- Account creation flow
