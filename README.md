# A Witch's Lair Restaurant

A magical restaurant ordering system with a mystical theme, featuring an interactive menu, order placement, and database storage.

## 🌟 Features

### **Main Website**
- **Home Page**: Company story, magic numbers, values, location/hours/contact
- **Menu Page**: Visual card-based menu with 12 magical dishes
- **Order Page**: Interactive ordering system with quantity controls
- **Legal Pages**: Terms of Use, Privacy Policy, Responsibility Disclosure, Cookie Preferences

### **Ordering System**
- Visual card-based dish selection
- Real-time quantity adjustment (+/- buttons)
- Live order summary with total calculation
- Customer information form
- Mystical delivery options (Broomstick, Teleportation, Cauldron Pickup)
- SQLite database storage
- Success toast notifications

### **Design Features**
- Gradient background throughout
- The Seasons font for headings
- TTDrugs font for body text
- Responsive design
- Hover effects and animations
- Toast notifications

### **Legal & Compliance**
- **Terms of Use**: Magical-themed terms and conditions
- **Privacy Policy**: Comprehensive data protection policy
- **Responsibility Disclosure**: Environmental and social responsibility
- **Cookie Preferences**: Interactive cookie management with JavaScript

## 🍽️ Menu Items

### **Icy Potions**
- Frozen Moonlight Fizz - $8.99
- Enchanted Berry Mist - $9.99
- Crystal Shard Cold Brew - $7.49
- Mermaid's Breath Lemonade - $6.99

### **Soothing Elixirs**
- Phoenix Flame Latte - $6.99
- Elderwood Brew - $5.99
- Moonlit Cocoa - $7.99
- Witch's Hearth Chai - $6.49

### **Cursed Courses**
- Dragonfire Roast - $15.99
- Hexed Harvest Pie - $12.99
- Shadowfang Burger - $13.99
- Sirens' Ink Pasta - $14.99

## 🚀 Quick Start

### **Prerequisites**
- Node.js (version 14 or higher)
- npm (comes with Node.js)
- **Desktop browser** (optimized for desktop usage only)

### **Installation**

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd witches-lair-restaurant
   
   # Or simply download and extract the files
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to: `http://localhost:3000`

### **Development Mode**
For development with auto-restart:
```bash
npm run dev
```

## 📁 Project Structure

```
witches-lair-restaurant/
├── index.html                    # Home page
├── menu.html                     # Menu page
├── place-order.html              # Order page
├── terms-of-use.html             # Terms of Use
├── privacy-policy.html           # Privacy Policy
├── responsibility-disclosure.html # Responsibility Disclosure
├── cookie-preferences.html       # Cookie Preferences
├── style.css                     # All styles
├── order.js                      # Order functionality
├── server.js                     # Backend server
├── package.json                  # Dependencies
├── orders.db                     # SQLite database (created automatically)
├── .gitignore                    # Git ignore file
├── README.md                     # Documentation
└── resources/                    # Images and assets
    ├── NBL.png
    ├── NBR.png
    ├── AWL logo gif.gif
    ├── fb.png
    ├── insta.png
    ├── x.png
    ├── dragonfire roast.png
    ├── Hexed Harvest Pie.png
    ├── Shadowfang Burger.png
    ├── Sirens' Ink Pasta.png
    ├── Phoenix Flame Latte.png
    ├── Elderwood Brew.png
    ├── Moonlit Cocoa.png
    ├── Witch's Hearth Chai.png
    ├── Frozen Moonlight Fizz.png
    ├── Enchanted Berry Mist.png
    ├── Crystal Shard Cold Brew.png
    └── Mermaid's Breath Lemonade.png
```

## 🛠️ Technical Details

### **Frontend**
- **HTML5**: Semantic structure
- **CSS3**: Flexbox, Grid, animations, responsive design
- **JavaScript**: ES6+, DOM manipulation, fetch API
- **Fonts**: The Seasons (headings), TTDrugs (body text)

### **Backend**
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **SQLite3**: Database
- **CORS**: Cross-origin resource sharing

### **Database Schema**
```sql
CREATE TABLE orders (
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
);
```

## 🎯 Usage Instructions

### **For Customers**

1. **Browse the Menu**
   - Visit `http://localhost:3000/menu`
   - View all 12 magical dishes with images
   - Check categories: Icy Potions, Soothing Elixirs, Cursed Courses

2. **Place an Order**
   - Visit `http://localhost:3000/place-order`
   - Click on dish cards to add items
   - Use +/- buttons to adjust quantities
   - Fill out customer information form
   - Select delivery method and payment
   - Click "Place Order" to submit

3. **Order Confirmation**
   - Success toast notification appears
   - Order is stored in database
   - Form resets for new order

### **For Administrators**

1. **View All Orders**
   - GET request to `http://localhost:3000/api/orders`
   - Returns JSON array of all orders
   - Includes customer info, items, totals, timestamps

2. **Database Access**
   - SQLite database file: `orders.db`
   - Use SQLite browser or command line to view data
   - All orders stored with full details

## 🔧 Configuration

### **Server Settings**
- **Port**: 3000 (default)
- **Database**: SQLite (orders.db)
- **CORS**: Enabled for all origins

### **Customization**
- **Port**: Change `PORT` environment variable
- **Database**: Modify connection in `server.js`
- **Styling**: Edit `style.css` for visual changes
- **Menu Items**: Update `place-order.html` and prices

## 🐛 Troubleshooting

### **Common Issues**

1. **Port already in use**
   ```bash
   # Kill process using port 3000
   npx kill-port 3000
   # Or change port in server.js
   ```

2. **Database errors**
   ```bash
   # Delete orders.db to reset database
   rm orders.db
   # Restart server to recreate
   ```

3. **Missing images**
   - Ensure all image files are in `resources/` folder
   - Check file names match exactly (case-sensitive)

4. **Dependencies not installed**
   ```bash
   npm install
   ```

### **Development Tips**

- Use `npm run dev` for auto-restart during development
- Check browser console for JavaScript errors
- Use browser dev tools to inspect network requests
- Database file is created automatically on first run

## 📝 API Endpoints

### **GET Routes**
- `GET /` - Home page
- `GET /menu` - Menu page  
- `GET /place-order` - Order page
- `GET /api/orders` - Get all orders (JSON)

### **POST Routes**
- `POST /api/orders` - Submit new order

### **Order Submission Format**
```json
{
  "customer_name": "John Doe",
  "contact_info": "john@example.com",
  "delivery_address": "123 Magic Street",
  "delivery_method": "Broomstick",
  "payment_method": "Card",
  "special_instructions": "Extra spicy",
  "order_items": "{\"Dragonfire Roast\":2,\"Phoenix Flame Latte\":1}",
  "total_amount": 38.97
}
```

## 🎨 Design System

### **Platform Optimization**
- **Desktop Only**: This website is optimized and intended for desktop usage only
- **Browser Support**: Modern desktop browsers (Chrome, Firefox, Safari, Edge)
- **Resolution**: Optimized for 1920x1080 and higher desktop resolutions

### **Colors**
- **Primary Gradient**: `linear-gradient(135deg, #0d2132, #336ccd, #3533cd)`
- **Accent Blue**: `#b8d4e3`
- **Text**: White on gradient, dark on white backgrounds

### **Typography**
- **Headings**: The Seasons font
- **Body**: TTDrugs font
- **Sizes**: Responsive scaling

### **Components**
- **Cards**: White background, rounded corners, shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Forms**: White inputs with blue borders
- **Toast**: Slide-in notifications

## 📄 License

MIT License - Feel free to use and modify for your own projects.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the console for errors
3. Ensure all dependencies are installed
4. Verify all image files are present

---

**Enjoy your magical dining experience at A Witch's Lair!** 🧙‍♀️✨
