import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Insights({ expenses }) {
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );
  const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;

    return totals;
  }, {});

  const highestCategory = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1],
  )[0];

  const categories = Object.entries(categoryTotals);

  const categoryPercentages = categories.map(([category, amount]) => ({
    category,
    amount,
    percentage:
      totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0,
  }));
  const categoryColors = {
    Food: "#789b86",
    Transport: "#b5a4c7",
    Shopping: "#e6cba8",
    Bills: "#a9c6c0",
    Entertainment: "#d9b7a7",
    Other: "#c8b8a6",
  };

  return (
    <div className="insights">
      <h2>Insights</h2>
      <p>Analyze your spending and understand where your money goes.</p>

      <div className="insight-card">
        <h3>Total Expenses</h3>
        <p>{totalExpenses} ⃁</p>
      </div>

      <div className="insight-card">
        <h3>Highest Spending Category</h3>
        <p>
          {highestCategory
            ? `${highestCategory[0]} - ${highestCategory[1]} ⃁`
            : "No expenses yet"}
        </p>
      </div>
      <div className="insight-card">
        <h3>Spending by Category</h3>

        {categoryPercentages.map(({ category, amount, percentage }) => (
          <div key={category} className="category-row">
            <span>{category}</span>
            <span>
              {amount} ⃁ ({percentage}%)
            </span>

            <div className="category-bar">
              <div
                className="category-progress"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        ))}

        <div className="insight-card">
          <h3>Spending Overview</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryPercentages}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryPercentages.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={categoryColors[entry.category] || "#d9b7a7"}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Insights;
