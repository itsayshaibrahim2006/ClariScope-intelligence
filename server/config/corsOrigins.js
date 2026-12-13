function getAllowedOrigins(frontendOrigin, nodeEnv) {
    const origins = new Set(
        (frontendOrigin || "http://localhost:5173")
            .split(",")
            .map((origin) => origin.trim())
            .filter(Boolean)
    );
    if (nodeEnv !== "production") {
        origins.add("http://localhost:5173");
        origins.add("http://127.0.0.1:5173");
    }
    return origins;
}

module.exports = { getAllowedOrigins };
