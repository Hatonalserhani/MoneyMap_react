function Sidebar({ onNavigate, activePage }) {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li
            className={activePage === "overview" ? "active" : ""}
            onClick={() => onNavigate("overview")}
          >
            Overview
          </li>

          <li
            className={activePage === "addExpense" ? "active" : ""}
            onClick={() => onNavigate("addExpense")}
          >
            Add Expense
          </li>

          <li
            className={activePage === "transactions" ? "active" : ""}
            onClick={() => onNavigate("transactions")}
          >
            Transactions
          </li>

          <li
            className={activePage === "insights" ? "active" : ""}
            onClick={() => onNavigate("insights")}
          >
            Insights
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
