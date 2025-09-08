import * as fs from "fs";
import * as path from "path";
import { Database as DB_TYPE } from "./types"

const PATH = path.join(__dirname, '..', '..', 'src/db.json');

export class Database {
  constructor() { }

  async readDb(): Promise<DB_TYPE> {

    const data = await fs.readFileSync(PATH, 'utf8')
    const result: DB_TYPE = JSON.parse(data)

    return result;
  }

  async writeDb(db: DB_TYPE): Promise<Boolean> {
    try {
      await fs.writeFileSync(PATH, JSON.stringify(db), "utf8")
      return true
    } catch (err) {
      console.error("Error: ", err)
      return false
    }
  }
} 