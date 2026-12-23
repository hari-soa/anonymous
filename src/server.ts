import { createApp } from "./app";
import { applySchema, createPool } from "./database/database";
import { readEnvironment } from "./config/environment";
import { startKeepAwake } from "./config/keepAwake";
import { createEntryModel } from "./models/entryModel";

const startServer = async () => {
  const { port, publicUrl, database } = readEnvironment(process.env);
  const pool = createPool(database);

  await applySchema(pool);

  createApp(createEntryModel(pool)).listen(port, () => {
    console.log(`Journal API listening on port ${port}`);
    startKeepAwake(publicUrl);
  });
};

startServer().catch((error) => {
  console.error("The server could not start", error);
  process.exit(1);
});
