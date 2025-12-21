# Express Scalable API

A scalable REST API built with Express.js, designed for high-performance applications. Wrapped with docker for horizontal scalling.

## Features

- RESTful API architecture
- Modular project structure
- Error handling middleware
- Environment configuration

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Getting Started

1. Copy a `.env.example` file in the root directory with name `.env`
2. Configure your environment variables
3. Start the development server:

```bash
npm run dev
```

## Project Structure

```
express-scalable-api/backend/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── app.js
├── .editorconfig
├── .gitignore
└── package.json
```

## API Endpoints

- `GET /api/` - Home endpoint
- `GET /api/status` - Health Checker

## Scripts

```bash
npm run dev      # Start development server
npm start        # Start production server
npm test         # Run tests
```

## Docker

To create docker container you need to run this command:

```bash
docker-compose up -d
```

If you need to scalling up or down run, this command:

```bash
docker compose scale backend=6
```
