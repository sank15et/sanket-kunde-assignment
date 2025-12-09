const { querySales } = require("../services/salesService");

const getSales = async (req, res) => {
  try {
    const result = await querySales(req.query);
    res.json(result);
  } catch (err) {
    console.error("Error in getSales:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { getSales };
