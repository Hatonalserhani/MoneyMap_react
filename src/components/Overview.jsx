function Overview({ expenses, onDeleteExpense }) {
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  return (
    <section className="overview">
      <h2>Overview</h2>

      <div className="expense-card">
        <h3>Total Expenses</h3>
        <h2>{totalExpenses.toFixed(2)} ⃁</h2>
      </div>

      <div className="recent-expenses">
        <h3>Recent Expenses</h3>
        {expenses.map((expense) => (
          <div key={expense.id}>
            <p>
              {expense.description} - {expense.amount}⃁
            </p>

            <button onClick={() => onDeleteExpense(expense.id)}>Delete</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Overview;
