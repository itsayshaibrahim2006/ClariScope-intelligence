const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

test("refuses production database configuration without TLS", () => {
    const result = spawnSync(process.execPath, ["-e", "require('./config/db')"], {
        cwd: path.resolve(__dirname, ".."),
        env: {
            ...process.env,
            NODE_ENV: "production",
            DB_USER: "tls-config-test",
            DB_NAME: "tls_config_test",
            DB_SSL: "false",
            DB_SSL_CA: ""
        },
        encoding: "utf8"
    });

    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /DB_SSL=true or DB_SSL_CA must be configured/);
});
