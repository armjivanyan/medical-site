const { app } = require("./app");
const { env } = require("./config/env");
const { connectDb } = require("./db/connect");

async function main() {
  await connectDb();
  app.listen(env.PORT, () => {
    console.log(`✅ API listening on http://localhost:${env.PORT}`);
  });
}

main().catch((err) => {
  console.error("❌ Failed to start server:", err);
  process.exit(1);
});