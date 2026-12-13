const test = require("node:test");
const assert = require("node:assert/strict");
const { getAllowedOrigins } = require("../config/corsOrigins");

test("allows both local Vite loopback origins outside production", () => {
    const origins = getAllowedOrigins("http://localhost:5173", "development");
    assert.equal(origins.has("http://localhost:5173"), true);
    assert.equal(origins.has("http://127.0.0.1:5173"), true);
});

test("keeps production CORS restricted to configured origins", () => {
    const origins = getAllowedOrigins("https://app.example.com", "production");
    assert.equal(origins.has("https://app.example.com"), true);
    assert.equal(origins.has("http://localhost:5173"), false);
    assert.equal(origins.has("http://127.0.0.1:5173"), false);
});
