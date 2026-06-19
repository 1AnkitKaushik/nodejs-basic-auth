# Dynamic Node.js Authentication Server with MongoDB

A secure, database-backed local backend application demonstrating how to implement custom HTTP Basic Authentication middleware using MongoDB storage and cryptographic password hashing via bcrypt.

## 🚀 Features
- **Dynamic User Databases:** Replaced hardcoded credentials with a dynamic MongoDB data layer.
- **Cryptographic Password Hashing:** Integrates `bcrypt` to salt and hash customer passwords, ensuring raw text is never stored.
- **Dedicated Sign-Up Endpoint:** Exposed an open registration routing pipeline to dynamically create new user documents.
- **Custom Security Middleware:** Decodes inbound Base64 network credentials and cross-references them against database hashes.

## 🛠️ Tech Stack & Tools Used
- **Runtime Environment:** Node.js
- **Backend Framework:** Express.js
- **Database Engine:** MongoDB (via Mongoose ODM)
- **Encryption Library:** Bcrypt
- **API Testing Clients:** Postman, MongoDB Compass

## 💻 How to Setup and Run Locally

1. Clone the repository:
```bash
   git clone [https://github.com/1AnkitKaushik/nodejs-basic-auth.git](https://github.com/1AnkitKaushik/nodejs-basic-auth.git)