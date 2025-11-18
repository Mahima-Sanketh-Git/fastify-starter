# 📘 **Fastify Server – Setup Guide**

This project is a simple Fastify server built using **Node.js**, **Fastify**, and **Nodemon** for auto-reload during development.

---

# 🧰 **1. Install Node.js**

To run this project, you must have **Node.js** installed on your machine.

### ✅ Download Node.js (LTS Recommended)

Download from the official site:

👉 [https://nodejs.org](https://nodejs.org)
(Choose the **LTS** version)

---

# 🧪 **2. Check Node.js & npm Versions**

After installation, check your Node and npm versions:

```bash
node -v
npm -v
```

Expected output example:

```
v20.10.0
10.5.0
```

If you see versions, Node.js is installed correctly.

---

# 📦 **3. Install Dependencies**

Run this in the project folder:

```bash
npm install fastify
npm install nodemon
```

---

# 📂 **4. Project Structure**

```
├── server.js
├── package.json
└── node_modules
```

---

# 🛠️ **5. Run the Server**

## Development Mode (Auto Reload)

Add this script inside **package.json**:

```json
"scripts": {
  "dev": "nodemon server.js"
}
```

Then run:

```bash
npm run dev
```

## Production Mode

```bash
node server.js
```

---

# 🚀 **6. Available Routes**

### 🔹 **GET /api**

Test route to confirm server is running.

### 🔹 **POST /api/user**

Body example:

```json
{
  "email": "example@gmail.com",
  "name": "Mahima",
  "age": 20
}
```

Validations:

* Age must be **16+**
* Email is required

---

# 🌍 **7. Accessing the Server**

Local:

```
http://localhost:8000/api
```

EC2 / VPS:

```
http://YOUR-SERVER-IP:8000/api
```

---