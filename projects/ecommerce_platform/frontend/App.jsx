import React, { useState, useEffect } from 'react';

const App = () => {
    const [view, setView] = useState('shop'); // shop, login, admin, cart
    const [user, setUser] = useState(null);
    const [products, setProducts] = useState([
        { id: 1, name: 'Cisco Router 2901', price: 150, stock: 10 },
        { id: 2, name: 'Cisco Switch 2960', price: 120, stock: 5 },
        { id: 3, name: 'Network Testing Kit', price: 45, stock: 20 }
    ]);
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const login = (e) => {
        e.preventDefault();
        setUser({ name: 'Admin', role: 'admin' });
        setView('shop');
    };

    const Navbar = () => (
        <nav style={{ display: 'flex', gap: '20px', padding: '10px', background: '#2563eb', color: 'white', borderRadius: '8px', marginBottom: '20px' }}>
            <span onClick={() => setView('shop')} style={{ cursor: 'pointer', fontWeight: 'bold' }}>Shop</span>
            <span onClick={() => setView('cart')} style={{ cursor: 'pointer' }}>Cart ({cart.length})</span>
            {user?.role === 'admin' && <span onClick={() => setView('admin')} style={{ cursor: 'pointer' }}>Admin</span>}
            <div style={{ marginLeft: 'auto' }}>
                {user ? `Hello, ${user.name}` : <span onClick={() => setView('login')} style={{ cursor: 'pointer' }}>Login</span>}
            </div>
        </nav>
    );

    if (view === 'login') {
        return (
            <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto', textAlign: 'center', fontFamily: 'Inter' }}>
                <h2>Login</h2>
                <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input type="text" placeholder="Username (any)" style={{ padding: '10px' }} />
                    <input type="password" placeholder="Password (any)" style={{ padding: '10px' }} />
                    <button type="submit" style={{ padding: '10px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '4px' }}>Sign In</button>
                    <button type="button" onClick={() => setView('shop')} style={{ background: 'none', border: 'none', color: '#666' }}>Cancel</button>
                </form>
            </div>
        );
    }

    if (view === 'admin') {
        return (
            <div style={{ padding: '20px', fontFamily: 'Inter' }}>
                <Navbar />
                <h2>Admin Dashboard - Inventory</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td>{p.name}</td>
                                <td>${p.price}</td>
                                <td>{p.stock}</td>
                                <td><button>Edit</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif' }}>
            <Navbar />
            <h1>E-Commerce Store</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {products.map(p => (
                    <div key={p.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '12px', transition: 'transform 0.2s' }}>
                        <div style={{ height: '150px', background: '#f8fafc', borderRadius: '8px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>📦</div>
                        <h3>{p.name}</h3>
                        <p style={{ color: '#64748b' }}>Technical hardware for enterprise networks.</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${p.price}</span>
                            <button onClick={() => addToCart(p)} style={{ background: '#2563eb', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer' }}>Add</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
