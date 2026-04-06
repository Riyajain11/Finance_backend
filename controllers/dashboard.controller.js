const Transaction = require("../models/Transaction");

const getSummary = async (req, res) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);
    let totalIncome = 0;
    let totalExpenses = 0;

    result.forEach((item) => {
      if (item._id === "income") totalIncome = item.total;
      if (item._id === "expense") totalExpenses = item.total;
    });

    const netBalance = totalIncome - totalExpenses;

    res.status(200).json({
      totalIncome,
      totalExpenses,
      netBalance,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getCategoryWise = async (req, res) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: { category: "$category", type: "$type" },
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]);

    const formatted = result.map((item) => ({
      category: item._id.category,
      type: item._id.type,
      total: item.total,
      count: item.count,
    }));

    res.status(200).json({ categories: formatted });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getMonthlyTrends = async (req, res) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
    ]);

    const formatted = result.map((item) => ({
      year: item._id.year,
      month: item._id.month,
      type: item._id.type,
      total: item.total,
    }));

    res.status(200).json({ trends: formatted });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getRecentActivity = async (req, res) => {
  try {
    const transactions = await Transaction.find({ isDeleted: false })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({ transactions });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getSummary,
  getCategoryWise,
  getMonthlyTrends,
  getRecentActivity,
};