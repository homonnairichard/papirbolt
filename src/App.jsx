import { useEffect, useState } from "react";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://192.168.50.49:3005/items")
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Items</h1>
      <ul>
        {items.map(item => (
          <><li key={item.id}>{item.name}, {item.price} Ft</li>
        </>
        ))}
      </ul>
    </div>
  );
}

export default App;
