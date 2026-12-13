require("./env");

const mysql = require("mysql2/promise");

const missing = ["DB_USER", "DB_NAME"].filter((key) => !process.env[key]);
if (missing.length) {
    throw new Error(`Missing database configuration: ${missing.join(", ")}. Set these in server/.env.`);
}
if (process.env.NODE_ENV === "production" &&
    process.env.DB_SSL !== "true" && !process.env.DB_SSL_CA) {
    throw new Error("DB_SSL=true or DB_SSL_CA must be configured for production database connections.");
}

const db = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: process.env.DB_SSL_CA
        ? { ca: process.env.DB_SSL_CA }
        : process.env.DB_SSL === "true"
            ? {}
            : undefined,
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = db;