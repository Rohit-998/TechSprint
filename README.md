# Vortex

> **Note:** The project I deployed will not work as my API quota exceeded.

Vortex is an AI-powered application built with the MERN stack (MongoDB, Express, React, Node.js) and Vite, leveraging Google Vertex AI for advanced AI capabilities.

[Live Demo](https://vortex-psi.vercel.app)

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS
- **Backend:** Node.js, Express.js, MongoDB
- **AI Integration:** Google Vertex AI
- **Image Storage:** Cloudinary

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB
- Google Cloud Project with Vertex AI enabled
- Cloudinary Account

## Environment Variables

### Server

Create a `.env` file in the `Server` directory with the following variables:

```env
PORT=8080
MONOGODB_URL=mongodb+srv://<your-db-url>
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GOOGLE_CLOUD_PROJECT_ID=your_project_id
GOOGLE_CLOUD_CREDENTIALS=path/to/your/credentials.json
```

### Client

Create a `.env` file in the `Client` directory with the following variables:

```env
VITE_SERVER_URL=http://localhost:8080
```

## Installation & Running

### 1. Setup Server

Navigate to the Server directory:

```bash
cd Server
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
# Development mode
npm run dev

# Production
npm start
```

The server will run on `http://localhost:8080` (or your defined PORT).

### 2. Setup Client

Navigate to the Client directory:

```bash
cd Client
```

Install dependencies:

```bash
npm install
```

Start the client:

```bash
npm run dev
```

The client will run on `http://localhost:5173`.

## Features

- AI-generated content using Google Vertex AI
- Image generation and storage integration
- Modern, responsive UI with TailwindCSS
