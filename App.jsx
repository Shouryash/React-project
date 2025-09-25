
import React, { useState, useEffect, useMemo } from "react"

// ✅ Sample product data
const PRODUCTS = [
  // Electronics
  { id: 1, name: "Vintage Camera", category: "Electronics", price: 120, image: "https://picsum.photos/seed/camera/600/400" },
  { id: 4, name: "Smart Watch", category: "Electronics", price: 220, image: "https://picsum.photos/seed/watch/600/400" },
  { id: 15, name: "DSLR Camera", category: "Electronics", price: 500, image: "https://picsum.photos/seed/dslr/600/400" },
  { id: 16, name: "Action Camera", category: "Electronics", price: 250, image: "https://picsum.photos/seed/actioncamera/600/400" },

  // Accessories / Bags
  { id: 2, name: "Leather Bag", category: "Accessories", price: 80, image: "https://picsum.photos/seed/bag/600/400" },
  { id: 5, name: "Sunglasses", category: "Accessories", price: 45, image: "https://picsum.photos/seed/sunglasses/600/400" },
  { id: 6, name: "Backpack", category: "Accessories", price: 60, image: "https://picsum.photos/seed/backpack/600/400" },
  { id: 9, name: "Travel Backpack", category: "Bags", price: 75, image: "https://picsum.photos/seed/backpack2/600/400" },
  { id: 10, name: "Handbag", category: "Bags", price: 95, image: "https://picsum.photos/seed/handbag/600/400" },
  { id: 11, name: "Laptop Bag", category: "Bags", price: 110, image: "https://picsum.photos/seed/laptopbag/600/400" },

  // Footwear / Shoes
  { id: 3, name: "Running Shoes", category: "Footwear", price: 95, image: "https://picsum.photos/seed/shoes/600/400" },
  { id: 8, name: "Formal Shoes", category: "Footwear", price: 130, image: "https://picsum.photos/seed/formal/600/400" },
  { id: 12, name: "Sports Sneakers", category: "Shoes", price: 120, image: "https://picsum.photos/seed/sneakers/600/400" },
  { id: 13, name: "Formal Shoes", category: "Shoes", price: 150, image: "https://picsum.photos/seed/formalshoes/600/400" },
  { id: 14, name: "Sandals", category: "Shoes", price: 45, image: "https://picsum.photos/seed/sandals/600/400" },

  // Clothing
  { id: 7, name: "Denim Jacket", category: "Clothing", price: 110, image: "https://picsum.photos/seed/jacket/600/400" },
  { id: 17, name: "Red T-Shirt", category: "Clothing", price: 35, image: "https://picsum.photos/seed/tshirt/600/400" },
  { id: 18, name: "Jeans Pants", category: "Clothing", price: 80, image: "https://picsum.photos/seed/jeans/600/400" },
  { id: 19, name: "Hoodie", category: "Clothing", price: 60, image: "https://picsum.photos/seed/hoodie/600/400" }
]


export default function App() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart")
    return saved ? JSON.parse(saved) : []
  })
  const [showMiniCart, setShowMiniCart] = useState(false)

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const categories = useMemo(() => ["All", ...new Set(PRODUCTS.map(p => p.category))], [])

  const filtered = PRODUCTS.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  )

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id)
      const updatedCart = found
        ? prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...prev, { ...product, qty: 1 }]
      // Show mini cart popup
      setShowMiniCart(true)
      setTimeout(() => setShowMiniCart(false), 2000)
      return updatedCart
    })
  }

  function changeQty(id, delta) {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item))
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f8f9fa", minHeight: "100vh" }}>
      {/* HEADER */}
      <header style={{ background: "#c25050ff", color: "#ebe9edff", padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>🛍️ My Catalog</h1>
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px", border: "none", width: "250px" }}
        />
        <div><strong>Cart ({cart.length})</strong></div>
      </header>

      {/* MINI CART POPUP */}
      {showMiniCart && (
        <div style={{
          position: "fixed",
          top: "70px",
          right: "20px",
          width: "250px",
          background: "#fff",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          borderRadius: "10px",
          padding: "15px",
          zIndex: 1000,
          animation: "slideIn 0.3s ease-out"
        }}>
          <h4>🛒 Added to Cart!</h4>
          {cart.slice(-1).map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
              <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", borderRadius: "6px", marginRight: "10px", objectFit: "cover" }} />
              <div>
                <p style={{ margin: 0 }}>{item.name}</p>
                <p style={{ margin: 0, fontWeight: "bold" }}>₹{item.price} × {item.qty}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FILTERS */}
      <div style={{ padding: "20px", textAlign: "center" }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: "5px",
              padding: "10px 16px",
              border: "none",
              borderRadius: "20px",
              background: category === cat ? "#c12078ff" : "#d2c3d6ff",
              color: category === cat ? "#f8f0f0ff" : "#333",
              cursor: "pointer",
              fontWeight: category === cat ? "bold" : "normal"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <main style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px", padding: "20px" }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: "#eadfdfff", borderRadius: "12px", boxShadow: "0 4px 6px rgba(8, 1, 20, 0.1)", overflow: "hidden" }}>
            <img src={p.image} alt={p.name} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
            <div style={{ padding: "15px" }}>
              <h3 style={{ margin: "0 0 10px" }}>{p.name}</h3>
              <p style={{ color: "#666", margin: "0 0 8px" }}>{p.category}</p>
              <p style={{ fontWeight: "bold", margin: "0 0 12px" }}>₹{p.price}</p>
              <button
                onClick={() => addToCart(p)}
                style={{ width: "100%", padding: "10px", border: "none", borderRadius: "6px", background: "#0b74de", color: "#fff", cursor: "pointer" }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* CART */}
      <section style={{ padding: "20px", background: "#fff", margin: "20px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 && <p>No items in cart.</p>}
        {cart.map(item => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
            <img src={item.image} alt={item.name} style={{ width: "70px", height: "70px", borderRadius: "8px", marginRight: "15px", objectFit: "cover" }} />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: "0 0 5px" }}>{item.name}</h4>
              <p style={{ margin: "0 0 5px" }}>₹{item.price} × {item.qty} = <strong>₹{item.price * item.qty}</strong></p>
              <div>
                <button
                  onClick={() => changeQty(item.id, -1)}
                  style={{
                    marginRight: "5px",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#da2626ff",
                    color: "#fff",
                    cursor: "pointer",
                    transition: "transform 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.2)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                >
                  −
                </button>

                <button
                  onClick={() => changeQty(item.id, +1)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#0b74de",
                    color: "#fff",
                    cursor: "pointer",
                    transition: "transform 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.2)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    marginLeft: "10px",
                    color: "red",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    transition: "transform 0.2s, color 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "scale(1.2)";
                    e.currentTarget.style.color = "#4d0841ff";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.color = "red";
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
        {cart.length > 0 && <h3>Total: ₹{total}</h3>}
      </section>

      {/* Keyframes for mini-cart */}
      <style>{`
        @keyframes slideIn {
          0% { transform: translateY(-20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
