function Transactions({ expenses }) {
  return (
    <section className="transactions">
      <h2>Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.description}</td>
              <td>{expense.category}</td>
              <td>{expense.date}</td>
              <td>{expense.amount} ⃁</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Transactions;
