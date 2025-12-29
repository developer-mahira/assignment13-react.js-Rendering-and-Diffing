import { useState } from "react";
import "./list.css";

const ItemList = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Mango" },
    { id: 4, name: "Orange" },
  ]);

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="container">
      <h2>React Rendering, Diffing & Keys</h2>

      <ul className="list">
        {items.map((item) => (
          <li key={item.id} className="list-item">
            <span>{item.name}</span>

            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemList;
