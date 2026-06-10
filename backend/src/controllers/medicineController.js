import { searchMedicinesService } from "../services/medicineService.js";

const searchMedicines = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({
      msg: "Please enter a search query",
    });
  }

  try {
    const results = await searchMedicinesService(query);

    res.json(results);
  } catch (error) {
    console.error("Medicine search error:", error);

    res.status(500).json({
      error: "Server error",
    });
  }
};

export default searchMedicines;