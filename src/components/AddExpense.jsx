import { useState } from "react";
function AddExpense({ onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!description.trim()) {
      newErrors.description = "Please enter a description";
    }

    if (!amount || Number(amount) <= 0) {
      newErrors.amount = "Amount must be greater than zero";
    }

    if (!date) {
      newErrors.date = "Please select a date";
    }

    const today = new Date().toISOString().split("T")[0];

    if (date && date > today) {
      newErrors.date = "Date cannot be in the future";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      description,
      amount: Number(amount),
      category,
      date,
    };

    onAddExpense(newExpense);
    setDescription("");
    setAmount("");
    setCategory("Food");
    setDate("");
  }
  return (
    <section className="add-expense">
      <h2>Add an Expense</h2>
      <p>Add a new expense to your records.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label> Description </label>
          <input
            type="text"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {errors.description && (
            <p className="error-message">{errors.description}</p>
          )}
        </div>

        <div>
          <label> Amount </label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.amount && <p className="error-message">{errors.amount}</p>}
        </div>

        <div>
          <label> Category </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label> Date </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          {errors.date && <p className="error-message">{errors.date}</p>}
        </div>

        <button type="submit" className="save-btn">
          Save Expense
        </button>
      </form>
    </section>
  );
}

export default AddExpense;
