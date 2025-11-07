import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

// 🌸 Default products for Rysa’s Bloom & Blossom Floral Boutique
const DEFAULT_PRODUCTS = [
  // 🌹 Bouquets
  {
    id: 1,
    image: '/public/red-rose-bouquet.jpg',
    name: "Red Rose Bouquet",
    category: 'Bouquet',
    description: 'A timeless bouquet of fresh red roses — perfect for expressing love and romance.',
    specs: '12 stems, wrapped in elegant paper',
    rating: 4.9,
    price: 1200,
    quantity: 5,
  },
  {
    id: 2,
    image: '/public/sunflower-bouquet.jpg',
    name: "Sunflower Joy Bouquet",
    category: 'Bouquet',
    description: 'Bright sunflowers bundled with greens to bring warmth and happiness.',
    specs: '8 large sunflowers with decorative wrap',
    rating: 4.8,
    price: 950,
    quantity: 7,
  },
  {
    id: 3,
    image: '/public/tulip-bundle.jpg',
    name: "Elegant Tulip Bundle",
    category: 'Bouquet',
    description: 'Soft pastel tulips hand-tied in satin ribbon — elegant and classy.',
    specs: '10 stems assorted pastel tulips',
    rating: 4.7,
    price: 1100,
    quantity: 6,
  },
  {
    id: 4,
    image: '/public/daisy-bouquet.jpg',
    name: "Mixed Daisy Bouquet",
    category: 'Bouquet',
    description: 'A cheerful mix of daisies in bright, happy colors.',
    specs: '12 stems of assorted daisies',
    rating: 4.6,
    price: 800,
    quantity: 9,
  },

  // 🌿 Potted Plants
  {
    id: 5,
    image: '/public/peace-lily.jpg',
    name: "Peace Lily Pot",
    category: 'Potted Plant',
    description: 'Elegant white peace lilies known for purifying air and adding tranquility.',
    specs: 'Medium ceramic pot, approx. 12 inches tall',
    rating: 4.8,
    price: 750,
    quantity: 4,
  },
  {
    id: 6,
    image: '/public/orchid-pot.jpg',
    name: "Mini Orchid Pot",
    category: 'Potted Plant',
    description: 'A delicate mini orchid that adds sophistication to any desk or room.',
    specs: 'Single-stem orchid in decorative pot',
    rating: 4.9,
    price: 980,
    quantity: 5,
  },
  {
    id: 7,
    image: '/public/lucky-bamboo.jpg',
    name: "Lucky Bamboo Pot",
    category: 'Potted Plant',
    description: 'Symbol of good fortune — ideal for home or office.',
    specs: '3-layer bamboo in glass vase',
    rating: 4.7,
    price: 600,
    quantity: 10,
  },
  {
    id: 8,
    image: '/public/succulent-trio.jpg',
    name: "Succulent Trio",
    category: 'Potted Plant',
    description: 'Three mini succulents in matching pastel pots — easy to care for and stylish.',
    specs: 'Set of 3 mini pots',
    rating: 4.8,
    price: 700,
    quantity: 8,
  },

  // 🌼 Flower Arrangements
  {
    id: 9,
    image: '/public/white-arrangement.jpg',
    name: "Classic White Arrangement",
    category: 'Flower Arrangement',
    description: 'A graceful mix of white roses, lilies, and baby’s breath for elegant events.',
    specs: 'Medium-sized table arrangement',
    rating: 4.9,
    price: 1500,
    quantity: 3,
  },
  {
    id: 10,
    image: '/public/pink-arrangement.jpg',
    name: "Romantic Pink Arrangement",
    category: 'Flower Arrangement',
    description: 'Soft pink roses and carnations arranged beautifully for romantic occasions.',
    specs: 'Heart-shaped basket design',
    rating: 4.7,
    price: 1350,
    quantity: 4,
  },
  {
    id: 11,
    image: '/public/lavender-arrangement.jpg',
    name: "Lavender Serenity Arrangement",
    category: 'Flower Arrangement',
    description: 'A soothing display of lavender blooms perfect for relaxation and peace.',
    specs: 'Glass vase, approx. 10 inches tall',
    rating: 4.8,
    price: 1200,
    quantity: 5,
  },
  {
    id: 12,
    image: '/public/tropical-arrangement.jpg',
    name: "Tropical Paradise Arrangement",
    category: 'Flower Arrangement',
    description: 'Vibrant tropical flowers arranged to bring color and energy to any space.',
    specs: 'Large arrangement for centerpiece',
    rating: 4.9,
    price: 1600,
    quantity: 2,
  },
];

function App() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [cart, setCart] = useState([]);

  const addProduct = (product) => {
    setProducts((prev) => [...prev, { id: Date.now(), ...product }]);
  };

  const updateQuantity = (id, change) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + change) } : p
      )
    );
  };

  const addToCart = (id) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === id);
      if (found)
        return prev.map((x) =>
          x.id === id ? { ...x, qty: x.qty + 1 } : x
        );
      const product = products.find((p) => p.id === id);
      return [...prev, { id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const changeCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((x) =>
          x.id === id ? { ...x, qty: Math.max(0, x.qty + delta) } : x
        )
        .filter((x) => x.qty > 0)
    );
  };

  const totalValue = products.reduce(
    (s, p) => s + p.price * p.quantity,
    0
  );
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <Router>
      <div className="container">
        <Header cartCount={cart.reduce((s, i) => s + i.qty, 0)} />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                updateQuantity={updateQuantity}
                addToCart={addToCart}
                totalValue={totalValue}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetails
                products={products}
                updateQuantity={updateQuantity}
                addToCart={addToCart}
              />
            }
          />
          <Route path="/add" element={<AddProductForm onAdd={addProduct} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                changeCartQty={changeCartQty}
                cartTotal={cartTotal}
              />
            }
          />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

function Header({ cartCount }) {
  return (
    <header className="header">
      <div>
        <h1>Rysa’s Bloom & Blossom Floral Boutique</h1>
        <p className="tag">Fresh Bouquets • Potted Plants • Elegant Arrangements</p>
      </div>
      <nav>
        <Link to="/">Products</Link>
        <Link to="/add">Add Product</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>
    </header>
  );
}

function Home({ products, updateQuantity, addToCart, totalValue }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const visible =
    filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <main>
      <div className="controls">
        <div>
          <label>Filter category: </label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="total">Overall Total: ₱{totalValue.toLocaleString()}</div>
      </div>

      <section className="grid">
        {visible.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            updateQuantity={updateQuantity}
            addToCart={addToCart}
          />
        ))}
      </section>
    </main>
  );
}

function ProductCard({ product, updateQuantity, addToCart }) {
  const subtotal = product.price * product.quantity;
  return (
    <article className={`card ${product.quantity < 5 ? 'low' : ''}`}>
      <Link to={`/product/${product.id}`} className="image-link">
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="cat">{product.category}</p>
        <p>Price: ₱{product.price.toLocaleString()}</p>
        <p>Qty: {product.quantity}</p>
        <p>Subtotal: ₱{subtotal.toLocaleString()}</p>
        <div className="card-actions">
          <button onClick={() => updateQuantity(product.id, +1)}>+</button>
          <button onClick={() => updateQuantity(product.id, -1)}>-</button>
          <button onClick={() => addToCart(product.id)}>Add to Cart</button>
        </div>
        {product.quantity < 5 && <div className="lowstock">⚠️ Low Stock</div>}
      </div>
    </article>
  );
}

function ProductDetails({ products, updateQuantity, addToCart }) {
  const { id } = useParams();
  const productId = parseInt(id, 10);
  const product = products.find((p) => p.id === productId);
  const navigate = useNavigate();

  if (!product) return <div className="notfound">Product not found</div>;

  return (
    <div className="detail">
      <button onClick={() => navigate(-1)} className="back">
        ← Back
      </button>
      <div className="detail-grid">
        <img src={product.image} alt={product.name} />
        <div>
          <h2>{product.name}</h2>
          <p className="cat">{product.category}</p>
          <p>{product.description}</p>
          <p><strong>Specs:</strong> {product.specs}</p>
          <p><strong>Rating:</strong> {product.rating} / 5</p>
          <p><strong>Price:</strong> ₱{product.price}</p>
          <p><strong>Quantity:</strong> {product.quantity}</p>
          <div className="detail-actions">
            <button onClick={() => updateQuantity(product.id, +1)}>+</button>
            <button onClick={() => updateQuantity(product.id, -1)}>-</button>
            <button onClick={() => addToCart(product.id)}>Add to Cart</button>
          </div>
          {product.quantity < 5 && <div className="lowstock">⚠️ Low Stock</div>}
        </div>
      </div>
    </div>
  );
}

function AddProductForm({ onAdd }) {
  const [form, setForm] = useState({
    image: '',
    name: '',
    category: '',
    description: '',
    specs: '',
    rating: '',
    price: '',
    quantity: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((v) => v === '')) {
      alert('Please fill all fields');
      return;
    }
    const product = {
      ...form,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity, 10),
    };
    onAdd(product);
    navigate('/');
  };

  return (
    <form className="addform" onSubmit={handleSubmit}>
      <h2>Add New Flower</h2>
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image path (e.g. /images/rose.jpg)" />
      <input name="name" value={form.name} onChange={handleChange} placeholder="Flower Name" />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category (e.g. Bouquet)" />
      <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <input name="specs" value={form.specs} onChange={handleChange} placeholder="Specifications" />
      <input name="rating" value={form.rating} onChange={handleChange} placeholder="Rating (e.g. 4.5)" />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price (number)" />
      <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity (number)" />
      <button type="submit">Add Flower</button>
    </form>
  );
}

function Cart({ cart, changeCartQty, cartTotal }) {
  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>₱{item.price}</td>
                <td>{item.qty}</td>
                <td>₱{(item.price * item.qty).toLocaleString()}</td>
                <td>
                  <button onClick={() => changeCartQty(item.id, +1)}>+</button>
                  <button onClick={() => changeCartQty(item.id, -1)}>-</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h3>Total: ₱{cartTotal.toLocaleString()}</h3>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© Rysa’s Bloom & Blossom Floral Boutique</p>
    </footer>
  );
}

export default App;
