const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Initialize SQLite database
const db = new sqlite3.Database('orders.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Create orders table
function initializeDatabase() {
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            contact_info TEXT NOT NULL,
            delivery_address TEXT NOT NULL,
            delivery_method TEXT,
            payment_method TEXT,
            special_instructions TEXT,
            order_items TEXT NOT NULL,
            total_amount REAL NOT NULL,
            order_date DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    db.run(createTableQuery, (err) => {
        if (err) {
            console.error('Error creating table:', err.message);
        } else {
            console.log('Orders table ready');
        }
    });
}

// API endpoint to handle order submissions
app.post('/api/orders', (req, res) => {
    const {
        customer_name,
        contact_info,
        delivery_address,
        delivery_method,
        payment_method,
        special_instructions,
        order_items,
        total_amount
    } = req.body;

    // Validate required fields
    if (!customer_name || !contact_info || !delivery_address || !order_items || !total_amount) {
        return res.status(400).json({ 
            error: 'Missing required fields',
            required: ['customer_name', 'contact_info', 'delivery_address', 'order_items', 'total_amount']
        });
    }

    // Insert order into database
    const insertQuery = `
        INSERT INTO orders (
            customer_name, contact_info, delivery_address, delivery_method,
            payment_method, special_instructions, order_items, total_amount
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(insertQuery, [
        customer_name,
        contact_info,
        delivery_address,
        delivery_method || 'Broomstick',
        payment_method || 'Cash',
        special_instructions || '',
        order_items,
        total_amount
    ], function(err) {
        if (err) {
            console.error('Error inserting order:', err.message);
            return res.status(500).json({ error: 'Failed to save order' });
        }

        console.log(`Order saved with ID: ${this.lastID}`);
        res.json({ 
            success: true, 
            orderId: this.lastID,
            message: 'Order successfully placed!'
        });
    });
});

// API endpoint to get all orders (for admin purposes)
app.get('/api/orders', (req, res) => {
    const query = 'SELECT * FROM orders ORDER BY order_date DESC';
    
    db.all(query, [], (err, rows) => {
        if (err) {
            console.error('Error fetching orders:', err.message);
            return res.status(500).json({ error: 'Failed to fetch orders' });
        }
        
        res.json(rows);
    });
});

// Serve the main pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, 'menu.html'));
});

app.get('/place-order', (req, res) => {
    res.sendFile(path.join(__dirname, 'place-order.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('- GET  / (home page)');
    console.log('- GET  /menu (menu page)');
    console.log('- GET  /place-order (order page)');
    console.log('- POST /api/orders (submit order)');
    console.log('- GET  /api/orders (view all orders)');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});
