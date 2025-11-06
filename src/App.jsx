import { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const addItem = () => {
    if (name.trim() === "" || amount === "") return;
    const newItem = { id: Date.now(), name, amount: parseFloat(amount) };
    setItems([...items, newItem]);
    setName("");
    setAmount("");
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="container">
      <h1>💰 Budget Calculator</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} — ₹{item.amount.toFixed(2)}
            <button onClick={() => deleteItem(item.id)}>❌</button>
          </li>
        ))}
      </ul>

      <h2>Total: ₹{total.toFixed(2)}</h2>
    </div>
  );
}

export default App;
