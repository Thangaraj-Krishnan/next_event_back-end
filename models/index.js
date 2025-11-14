import { sequelize } from "../db.js";
import { Registration } from "./Registration.js";

export const db = {
  sequelize,
  Registration,
};
