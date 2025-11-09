import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch,useSelector } from 'react-redux'
import { addOrder, clearOrders, removeOrder, selectOrders } from './components/createSlice'


function App() {
    const dispatch = useDispatch();
    const orders = useSelector(selectOrders);

    const [customerName , setCustomerName] = useState("");
    const [productName,setProductName] = useState("");

   const handleAddOrder = () => {
    if (customerName && productName) {
      dispatch(addOrder({ customerName, productName }));
      setCustomerName("");
      setProductName("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>E Cart</h1>

      <div>
        <label>
          Your Name:{" "}
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </label>
        <br /><br />
        <label>
          Product Name:{" "}
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </label>
        <br /><br />
        <button onClick={handleAddOrder}>Add Order</button>
        <button onClick={() => dispatch(clearOrders())}>Clear All</button>
      </div>

      <h2>Your Cart</h2>
      {orders.length === 0 ? (
        <p>No items yet</p>
      ) : (
        <ul>
          {orders.map((order, index) => (
            <li key={index}>
              {order.customerName} ordered {order.productName}
              <button onClick={() => dispatch(removeOrder(index))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
