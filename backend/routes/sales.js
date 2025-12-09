const express = require("express");
const { getSales } = require("../controllers/salesController");

const router = express.Router();

// GET /api/sales?search=&region=&gender=&ageMin=&ageMax=&category=&tags=&paymentMethod=&dateFrom=&dateTo=&sort=&page=
router.get("/", getSales);

module.exports = router;
