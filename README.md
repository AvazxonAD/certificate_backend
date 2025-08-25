# Express TypeScript Server

Professional Express.js server with TypeScript, MySQL, and best practices.

## Features

- 🚀 Express.js with TypeScript
- 🔒 Security middleware (Helmet, CORS)
- 📊 MySQL database integration
- 🛡️ Error handling
- 📝 Request logging
- ✅ Input validation
- 🔑 JWT authentication ready

## Project Structure

```
server/
├── src/
│   ├── config/          # Database and other configurations
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Data models
│   ├── routes/          # Route definitions
│   ├── services/        # Business logic
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation schemas
│   └── app.ts          # Application entry point
├── dist/               # Compiled JavaScript files
├── package.json
├── tsconfig.json
└── .env.example
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure your database credentials in `.env`

4. Run in development:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## API Endpoints

- `GET /api/health` - Server health check