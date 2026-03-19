# 🚀 Fastify Starter

A lightweight, high-performance REST API starter template built with **Fastify**, **JavaScript**, and **Node.js**. Designed to help you get a production-ready backend up and running in minutes.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Why Fastify?
- ⚡ **Blazing fast** – one of the fastest Node.js web frameworks available
- 🔒 **Schema-based validation** – built-in JSON Schema support for request/response validation
- 📝 **Structured logging** – powered by [Pino](https://getpino.io/) for high-performance logging
- 🔌 **Plugin architecture** – highly extensible with a rich ecosystem of plugins
- 🛡️ **TypeScript-friendly** – first-class TypeScript support out of the box

### What's Included
- ✅ Fastify server configured with logging enabled
- ✅ Sample `GET` route returning a JSON response
- ✅ Sample `POST` route with request body parsing and validation
- ✅ ES Module (`import`/`export`) syntax
- ✅ Nodemon for automatic server reload during development
- ✅ Easily extensible for adding routes, plugins, and middleware

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Node.js](https://nodejs.org) | v18+ (LTS) | JavaScript runtime |
| [Fastify](https://fastify.dev) | ^5.6.2 | Web framework |
| [Nodemon](https://nodemon.io) | ^3.1.11 | Dev auto-reload |
| JavaScript (ES Modules) | ES2020+ | Language |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18 or higher → [Download](https://nodejs.org) (choose the **LTS** version)
- **npm** v9 or higher (bundled with Node.js)

Verify your installations:

```bash
node -v   # e.g. v20.10.0
npm -v    # e.g. 10.5.0
```

---

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Mahima-Sanketh-Git/fastify-starter.git
   cd fastify-starter
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

---

## ⚡ Quick Start

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start on **http://localhost:8000** and automatically reload when you save changes.

### Production Mode

```bash
node server.js
```

You should see output similar to:

```
{"level":"info","msg":"Server listening at http://0.0.0.0:8000"}
🚀 Server running on http://localhost:8000
```

---

## 📂 Project Structure

```
fastify-starter/
├── server.js          # Main application entry point – routes & server config
├── package.json       # Project metadata, scripts, and dependencies
├── package-lock.json  # Locked dependency versions
└── node_modules/      # Installed npm packages (auto-generated)
```

### Folder Organization

| File / Folder | Description |
|---------------|-------------|
| `server.js` | Fastify instance creation, route definitions, and server startup |
| `package.json` | Project configuration – name, version, scripts, and dependencies |
| `package-lock.json` | Exact dependency tree snapshot for reproducible installs |
| `node_modules/` | Third-party packages installed by npm (do not commit) |

---

## 📡 API Reference

Base URL: `http://localhost:8000`

---

### `GET /api`

Returns a demo JSON payload. Useful for verifying the server is running.

**Request**

```bash
curl -X GET http://localhost:8000/api
```

**Response** — `401 Unauthorized`

```json
{
  "how": "HO",
  "myName": "Mahima Sanketh",
  "message": "Hello World",
  "time": "1000",
  "price": "100$",
  "isTrue": true,
  "age": 10
}
```

---

### `POST /api/user`

Creates a new user after validating the request body.

**Request**

```bash
curl -X POST http://localhost:8000/api/user \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "name": "Mahima", "age": 25}'
```

**Request Body**

| Field   | Type   | Required | Description              |
|---------|--------|----------|--------------------------|
| `email` | string | ✅ Yes   | User's email address     |
| `name`  | string | ✅ Yes   | User's full name         |
| `age`   | number | ✅ Yes   | User's age (must be 16+) |

**Successful Response** — `200 OK`

```json
{
  "email_address": "user@example.com",
  "user_name": "Mahima",
  "user_age": 25
}
```

**Validation Error – Age too low** — `200`

```json
{
  "error": "User must be at least 16 years old",
  "success": false
}
```

**Validation Error – Missing email** — `404`

```json
{
  "error": "Email is required",
  "success": false
}
```

---

### Accessing from a Remote Server (EC2 / VPS)

```
http://YOUR-SERVER-IP:8000/api
```

> Make sure port `8000` is open in your firewall / security group rules.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open a Pull Request** against the `main` branch

Please ensure your code follows the existing style and that you have tested your changes locally before submitting.

---

## 📄 License

This project is licensed under the **ISC License**. See the [LICENSE](./LICENSE) file for details.

---

<p align="center">Built with ❤️ using <a href="https://fastify.dev">Fastify</a></p>