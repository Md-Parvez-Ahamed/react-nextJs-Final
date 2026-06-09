import { useState } from "react";

function ShoppingCart() {
  // ১. কার্টের স্টেট ডিফাইন (বাস্তব প্রজেক্টের মতো অবজেক্টের অ্যারে)
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "আম্মুর জন্য শাড়ি", price: 5000, quantity: 1 },
  ]);

  // ২. প্লাস (+) বাটনের ফাংশন: আগের স্টেটের (prevCart) ওপর ভিত্তি করে কোয়ান্টিটি বাড়ানো
  function handlePlus(id) {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function updateCart(id) {
    setCartItems((previousV) =>
      previousV.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  // ৩. মাইনাস (-) বাটনের ফাংশন: কোয়ান্টিটি ১ এর বেশি থাকলে কমানো
  function handleMinus(id) {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  // ৪. 'reduce' মেথড দিয়ে সঠিকভাবে মোট দাম (Total Price) বের করা
  const totalPrice = cartItems.reduce((accumulator, currentItem) => {
    // প্রতিবার লুপে কারেন্টের আইটেমের দাম ও কোয়ান্টিটি গুণ হয়ে accumulator-এ যোগ হবে
    return accumulator + currentItem.price * currentItem.quantity;
  }, 0);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "400px",
        margin: "auto",
      }}
    >
      <h2
        style={{
          borderBottom: "2px solid #f60",
          paddingBottom: "10px",
          color: "#333",
        }}
      >
        দারাজ শপিং কার্ট
      </h2>

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{ borderBottom: "1px solid #eee", padding: "15px 0" }}
        >
          <h4 style={{ margin: "0 0 5px 0", color: "#222" }}>{item.name}</h4>
          <p style={{ margin: "0 0 10px 0", color: "#666" }}>
            মূল্য: ৳{item.price}
          </p>

          {/* প্লাস-মাইনাস বাটন কন্ট্রোল */}
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <button
              onClick={() => handleMinus(item.id)}
              style={{
                padding: "5px 12px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              -
            </button>
            <span
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                minWidth: "20px",
                textAlign: "center",
              }}
            >
              {item.quantity}
            </span>
            <button
              onClick={() => handlePlus(item.id)}
              style={{
                padding: "5px 12px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              +
            </button>
          </div>
        </div>
      ))}

      {/* ৫. টোটাল প্রাইস সেকশন */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#f9f9f9",
          borderRadius: "5px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontWeight: "bold",
            fontSize: "18px",
            color: "#f60",
          }}
        >
          মোট হিসাব (Total Price): ৳{totalPrice}
        </p>
      </div>
    </div>
  );
}

export default ShoppingCart;
