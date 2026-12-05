
import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/usermodel.js";
import { createStudentsTable } from "../models/studentModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createStudentsTable();

  console.log("Database tables are ready!");
}
