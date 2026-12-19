import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Overview from "./components/Overview";
import AddExpense from "./components/AddExpense";
import Insights from "./components/Insights";
import Transactions from "./components/Transactions";
import { useState, useEffect } from "react";

function App() {
  const [activePage, setActivePage] = useState("overview");

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  function handleAddExpense(newExpense) {
    setExpenses((expenses) => [...expenses, newExpense]);
  }

  function handleDeleteExpense(id) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    );
  }
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);
  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        <main className="main-content">
          {activePage === "overview" && (
            <Overview
              expenses={expenses}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activePage === "addExpense" && (
            <AddExpense onAddExpense={handleAddExpense} />
          )}

          {activePage === "insights" && <Insights expenses={expenses} />}
          {activePage === "transactions" && (
            <Transactions expenses={expenses} />
          )}
        </main>
      </div>
    </>
  );
}

export default App;
