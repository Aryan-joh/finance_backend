const Transaction = require('../models/Transaction');

exports.getSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });

    let totalIncome = 0;
    let totalExpense = 0;
    let categoryWise = {};

    transactions.forEach(t => {
      //  skip invalid records
      if (!t.amount || !t.type) return;

      // ensure amount is a number
      const amount = Number(t.amount);
      if (isNaN(amount)) return;

      // correct type handling
      if (t.type === 'income') {
        totalIncome += amount;
      } else if (t.type === 'expense') {
        totalExpense += amount;
      }

      // safe category handling
      const category = t.category || "other";

      if (!categoryWise[category]) {
        categoryWise[category] = 0;
      }

      categoryWise[category] += amount;
    });

    res.json({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      categoryWise
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};