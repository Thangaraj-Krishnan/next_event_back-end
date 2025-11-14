import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

export const Registration = sequelize.define(
  "Registration",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    full_name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other", "Prefer not to say"),
      allowNull: true,
    },
    age: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { isEmail: true },
      unique: true,
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    institution: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    district_city: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    participant_category: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    areas_of_interest: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    participation_options: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    heard_about: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    agreed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "registrations",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);
