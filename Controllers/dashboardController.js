const Record = require('../Models/Record');

const getSummary = async (req, res) => {
  try {
    const pipeline = [
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ];

    const categoryPipeline = [
      {
        $group: {
          _id: { type: '$type', category: '$category' },
          total: { $sum: '$amount' }
        }
      }
    ];

    const [totalsResult, categoriesResult, recentActivity] = await Promise.all([
      Record.aggregate(pipeline),
      Record.aggregate(categoryPipeline),
      Record.find().sort({ date: -1 }).limit(5).populate('userId', 'name')
    ]);

    let income = 0;
    let expenses = 0;

    totalsResult.forEach(item => {
      if (item._id === 'income') income = item.total;
      if (item._id === 'expense') expenses = item.total;
    });

    const netBalance = income - expenses;



    const categoryBreakdown = categoriesResult.map(c => ({
      type: c._id.type,
      category: c._id.category,
      total: c.total
    }));

    res.json({
      summary: {
        totalIncome: income,
        totalExpenses: expenses,
        netBalance
      },
      categoryBreakdown,
      recentActivity
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating dashboard summary', error: error.message });
  }
};

module.exports = { getSummary };
