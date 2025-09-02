# Date Me - Setup Instructions

## Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

## Quick Start

### 1. Install Dependencies

From the root directory, run:

```bash
npm run install:all
```

This will install dependencies for both frontend and backend.

### 2. Start MongoDB

Make sure MongoDB is running on your system:

**Local MongoDB:**
```bash
# Start MongoDB service (varies by OS)
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**MongoDB Atlas:**
- Update the connection string in `backend/src/app.module.ts`
- Replace `mongodb://localhost:27017/dateme` with your Atlas connection string

### 3. Start the Application

From the root directory, run:

```bash
npm run dev
```

This will start both frontend and backend simultaneously:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## Individual Commands

If you prefer to run frontend and backend separately:

### Frontend Only
```bash
cd frontend
npm install
npm run dev
```

### Backend Only
```bash
cd backend
npm install
npm run start:dev
```

## Project Structure

```
date-me/
├── frontend/                 # Next.js application
│   ├── app/                 # App router pages
│   │   ├── page.tsx         # Landing page
│   │   ├── discover/        # Discover page
│   │   ├── chat/[userId]/   # Chat interface
│   │   └── signup/          # User registration
│   ├── lib/                 # Utilities and types
│   └── package.json
├── backend/                 # Nest.js API server
│   ├── src/
│   │   ├── users/          # User management
│   │   ├── chats/          # Chat system with WebSocket
│   │   ├── guest/          # Guest user management
│   │   └── main.ts         # Application entry point
│   └── package.json
├── package.json            # Root package.json with scripts
└── README.md
```

## Features

### ✅ Implemented Features

1. **Landing Page**
   - Beautiful romantic theme with Tailwind CSS
   - Responsive design with heart animations
   - Feature highlights and call-to-action

2. **Discover Page**
   - Grid of user profile cards
   - Automatic guest ID generation
   - Direct chat initiation

3. **Chat System**
   - Real-time messaging with Socket.io
   - Message history persistence
   - Typing indicators
   - User-friendly interface

4. **Guest System**
   - Automatic guest ID generation
   - Guest to user conversion
   - Preserved chat history

5. **Backend API**
   - RESTful endpoints for users and chats
   - WebSocket for real-time messaging
   - MongoDB integration
   - Guest user management

## API Endpoints

### Users
- `POST /users` - Create new user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users/convert-guest` - Convert guest to user

### Chats
- `POST /chats/create` - Create new chat
- `GET /chats/user/:userId` - Get user's chats
- `GET /chats/:chatId/messages` - Get chat messages
- `POST /chats/message` - Send message
- `POST /chats/:chatId/read` - Mark messages as read

### Guest
- `POST /guest/create` - Create guest user
- `GET /guest/:guestId` - Get guest info
- `POST /guest/:guestId/chat` - Add chat to guest
- `POST /guest/:guestId/convert` - Convert guest to user

## WebSocket Events

### Client to Server
- `join` - Join user room
- `sendMessage` - Send message
- `typing` - Typing indicator
- `markAsRead` - Mark messages as read

### Server to Client
- `messageReceived` - New message received
- `userTyping` - User typing indicator
- `messagesRead` - Messages marked as read
- `error` - Error message

## Customization

### MongoDB Connection
Update the connection string in `backend/src/app.module.ts`:

```typescript
MongooseModule.forRoot('your-mongodb-connection-string')
```

### Styling
The app uses a romantic color palette defined in `frontend/tailwind.config.js`:
- `romantic` - Red/pink tones
- `love` - Pink/magenta tones  
- `soft` - Light gray tones

### Dummy Data
User profiles are defined in `frontend/lib/dummyData.ts`. You can modify this to add more users or change the data.

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `app.module.ts`
   - Verify database permissions

2. **Port Already in Use**
   - Frontend: Change port in `frontend/package.json` scripts
   - Backend: Change port in `backend/src/main.ts`

3. **CORS Issues**
   - Update CORS origin in `backend/src/main.ts`
   - Ensure frontend URL matches CORS configuration

4. **Socket.io Connection Issues**
   - Check WebSocket gateway configuration
   - Verify CORS settings for WebSocket

## Development

### Adding New Features

1. **Frontend**: Add new pages in `frontend/app/`
2. **Backend**: Create new modules in `backend/src/`
3. **Database**: Add new schemas in respective module folders

### Code Style

- Frontend: Uses TypeScript with Next.js App Router
- Backend: Uses TypeScript with Nest.js
- Styling: Tailwind CSS with custom romantic theme
- Database: MongoDB with Mongoose ODM

## Production Deployment

### Environment Variables
Create `.env` files for production:

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

**Backend (.env):**
```
MONGODB_URI=your-production-mongodb-uri
PORT=3001
NODE_ENV=production
```

### Build Commands
```bash
# Build both frontend and backend
npm run build

# Build frontend only
cd frontend && npm run build

# Build backend only  
cd backend && npm run build
```

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check MongoDB connection and logs
4. Verify all dependencies are installed correctly
