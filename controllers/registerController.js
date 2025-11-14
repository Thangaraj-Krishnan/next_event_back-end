import { db } from "../models/index.js";
import { Op } from "sequelize";

const { Registration } = db;

export const handleRegister = async (req, res, next) => {
  try {
    const {
      full_name,
      gender,
      age,
      email,
      mobile,
      institution,
      district_city,
      participant_category,
      areas_of_interest = [],
      participation_options = [],
      heard_about,
      comments,
      agreed,
    } = req.body;

    const existing = await Registration.findOne({
      where: { [Op.or]: [{ email }, { mobile }] },
    });

    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: "Already registered!" });
    }

    const { id } = await Registration.create({
      full_name,
      gender,
      age,
      email,
      mobile,
      institution,
      district_city,
      participant_category,
      areas_of_interest,
      participation_options,
      heard_about,
      comments,
      agreed,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful 🎉",
      data: { id },
    });
  } catch (error) {
    console.error("Controller Error:", error);
    return next(error);
  }
};
