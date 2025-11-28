# LexHelps Landing Page

A sophisticated, modern landing page for LexHelps - an AI-powered life admin assistant. Built with React, TypeScript, Express, and Tailwind CSS.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

## 🚀 Getting Started

### 1. Install Dependencies

First, install all project dependencies:

```bash
npm install
```

This will install all required packages including React, Express, TypeScript, Tailwind CSS, and other dependencies.

### 2. Environment Setup

The application uses environment variables for configuration. You can set these in your shell or create a `.env` file:

- `PORT` - Server port (default: 5000)
- `HOST` - Server host (default: localhost)
- `NODE_ENV` - Environment mode (development/production)

Example `.env` file:
```env
PORT=5000
HOST=localhost
NODE_ENV=development
```

### 3. Run the Development Server

Start the development server:

```bash
npm run dev
```

This will:
- Start the Express server on port 5000 (or the port specified in `PORT`)
- Enable Vite's hot module replacement for the React frontend
- Serve both the API and client from the same server

The application will be available at:
- **Frontend**: http://localhost:5000
- **API**: http://localhost:5000/api

### 4. Alternative: Run Client Only (Development)

If you only want to run the Vite dev server for the frontend:

```bash
npm run dev:client
```

This runs Vite's development server on port 5000.

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the full-stack development server (Express + Vite) |
| `npm run dev:client` | Start only the Vite development server for the frontend |
| `npm run build` | Build the application for production |
| `npm start` | Start the production server (requires build first) |
| `npm run check` | Run TypeScript type checking |
| `npm run db:push` | Push database schema changes (if using Drizzle ORM) |

## 🏗️ Project Structure

```
LexHelpsLanding/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── layout/     # Layout components (Navbar, Footer)
│   │   │   ├── sections/   # Page sections (Hero, Features, etc.)
│   │   │   └── ui/         # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
│   └── index.html          # HTML entry point
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── static.ts          # Static file serving
│   └── vite.ts            # Vite middleware setup
├── shared/                 # Shared code between client and server
│   └── schema.ts          # Shared TypeScript types/schemas
└── attached_assets/        # Static assets (images, etc.)
```

## 🛠️ Technology Stack

- **Frontend**:
  - React 19
  - TypeScript
  - Tailwind CSS 4
  - Vite
  - Radix UI components
  - Framer Motion
  - React Query (TanStack Query)

- **Backend**:
  - Express.js
  - TypeScript
  - Node.js

- **Development Tools**:
  - tsx (TypeScript execution)
  - ESLint/TypeScript compiler
  - Drizzle ORM (for database)

## 🐛 Troubleshooting

### Error: `listen ENOTSUP: operation not supported on socket 0.0.0.0:5000`

This error occurs on macOS when trying to bind to `0.0.0.0` with certain socket options. The server configuration has been updated to use `localhost` by default. If you need to bind to all interfaces, you can:

1. Set the `HOST` environment variable:
   ```bash
   HOST=0.0.0.0 npm run dev
   ```

2. Or modify `server/index.ts` to use your preferred host.

### Port Already in Use

If port 5000 is already in use:

1. Find and kill the process using the port:
   ```bash
   # macOS/Linux
   lsof -ti:5000 | xargs kill -9
   
   # Or use a different port
   PORT=3000 npm run dev
   ```

### Module Not Found Errors

If you encounter module not found errors:

1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### TypeScript Errors

Run type checking to see detailed errors:
```bash
npm run check
```

## 🏭 Production Build

To build the application for production:

```bash
npm run build
```

This will:
- Compile TypeScript
- Build the React frontend
- Bundle and optimize assets
- Output to the `dist/` directory

To run the production build:

```bash
npm start
```

## 📝 Development Notes

- The server serves both the API and the frontend from the same port
- In development, Vite middleware handles the frontend with HMR
- In production, static files are served from the `dist/public` directory
- The project uses ES modules (`"type": "module"` in package.json)

## 🔒 Security Notes

- Never commit `.env` files with sensitive data
- Review dependencies regularly: `npm audit`
- Fix vulnerabilities: `npm audit fix`

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues or questions, please open an issue on the repository.

