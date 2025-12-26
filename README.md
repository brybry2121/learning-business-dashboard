# Business Automation Dashboard

A comprehensive web-based Financial & Inventory Dashboard that integrates all 4 core financial reports with automatic synchronization. Perfect for small businesses following QuickBooks-style accounting principles.

## 🌟 Features

### 📊 Complete Financial Reporting Suite

#### **Income Statement**
- Track revenues from multiple sources
- Record Cost of Goods Sold (COGS)
- Manage operating expenses
- Calculate gross profit, operating income, and net income automatically
- Support for other income/expenses and taxes
- Real-time calculations with every entry

#### **Balance Sheet**
- **Assets:** Current assets (cash, inventory, receivables) and fixed assets (equipment, property)
- **Liabilities:** Current and long-term liabilities with full tracking
- **Owner's Equity:** Contributed capital and retained earnings (auto-calculated from net income)
- **Auto-balancing validation** with visual indicators
- Dynamic recalculation ensuring Assets = Liabilities + Equity

#### **Cash Flow Statement**
- **Operating Activities:** Track cash from day-to-day business operations
- **Investing Activities:** Monitor cash used for investments and asset purchases
- **Financing Activities:** Record loans, capital contributions, and repayments
- **Net Change in Cash** automatically calculated across all activities
- Detailed line-item tracking for each cash flow category

#### **Inventory Management**
- Complete item tracking with SKU, name, category, and tax information
- Unit cost and selling price management
- Real-time quantity tracking
- **Automatic valuation:** Total inventory value, retail value, and potential profit
- Tax code support (Standard, Reduced, Zero-rated, Exempt)
- Category filtering (Electronics, Furniture, Office Supplies, Food & Beverage, etc.)
- Quick-action buttons for sales, expenses, loans, and tax recording

### 🔄 Automatic Synchronization

The dashboard implements **real-time synchronization** across all financial statements:

- **When inventory is added:**
  - Balance Sheet: Inventory added as Current Asset
  - Cash Flow: Purchase recorded as Operating Outflow
  - All totals recalculated instantly

- **When sales are recorded:**
  - Income Statement: Revenue and COGS updated
  - Inventory: Quantity reduced
  - Cash Flow: Cash inflow from operations
  - Balance Sheet: Assets adjusted

- **When expenses are added:**
  - Income Statement: Operating expenses updated
  - Cash Flow: Operating outflow recorded
  - Net income recalculated
  - Retained earnings updated in Balance Sheet

### 📤 Print & Export Capabilities

- **Print Support:** Professional print layouts for all reports
- **CSV Export:** Download data for:
  - Income Statement
  - Balance Sheet
  - Cash Flow Statement
  - Inventory List
- **PDF-ready:** Use browser print-to-PDF for permanent records

## 🚀 How to Use

### Quick Start

1. **Open the dashboard:** Open `index.html` in any modern web browser
2. **Navigate between reports:** Use the tab buttons at the top
3. **Add data:** Use the input forms in each section
4. **Watch auto-sync in action:** Changes automatically update all related reports

### Example Workflow

1. **Add Initial Capital:**
   - Go to Balance Sheet → Owner's Equity → Contributed Capital
   - Add "Initial Investment" with amount

2. **Add Inventory:**
   - Go to Inventory Management
   - Fill in SKU, name, costs, quantity, category, and tax code
   - Click "Add Item"
   - ✅ Automatically updates Balance Sheet (Assets) and Cash Flow (Outflow)

3. **Record a Sale:**
   - Click "Sale" button next to inventory item
   - Enter quantity sold and sale price
   - ✅ Automatically updates:
     - Income Statement (Revenue + COGS)
     - Inventory (Reduced quantity)
     - Cash Flow (Operating Inflow)

4. **Add Operating Expenses:**
   - Go to Income Statement → Operating Expenses
   - Add expenses like "Rent", "Utilities", etc.
   - ✅ Net Income automatically recalculated
   - ✅ Retained Earnings updated in Balance Sheet

5. **Review Financial Health:**
   - Check Balance Sheet is balanced (✓ indicator)
   - Review Net Income on Income Statement
   - Analyze Net Change in Cash on Cash Flow Statement

## 💾 Data Persistence

- All data is stored in **browser localStorage**
- Data persists across browser sessions
- Each user's data is isolated to their browser
- No server required - fully client-side

## 🎨 Technology Stack

- **Frontend:** Pure HTML5, CSS3, JavaScript (ES6+)
- **Storage:** Browser localStorage API
- **Architecture:** Modular JavaScript with clear separation:
  - `dashboard.js` - Core dashboard and financial statement logic
  - `inventoryActions.js` - Inventory action buttons (Sale, Expense, Loan, Tax)
  - `updateLinkedStatements.js` - Auto-synchronization engine
  - `linkstatus.js` - Statement connectivity validation
- **No dependencies:** No frameworks, no build process, no backend
- **Fully static:** Deploy anywhere (Vercel, Netlify, GitHub Pages, etc.)

## 📱 Responsive Design

- Mobile-friendly layout
- Touch-optimized buttons
- Responsive tables with horizontal scroll
- Adapts to screen sizes from mobile to desktop

## 🧮 Accounting Principles

The dashboard follows **standard accounting principles**:

- **Double-entry bookkeeping** concepts
- **Accrual basis** accounting support
- **Balance Sheet equation:** Assets = Liabilities + Owner's Equity
- **Income Statement flow:** Revenue - COGS - Expenses = Net Income
- **Cash Flow categorization:** Operating, Investing, Financing
- **QuickBooks-style** terminology and structure

## 📋 Features Checklist

- ✅ Income Statement with full P&L tracking
- ✅ Balance Sheet with auto-balancing
- ✅ Cash Flow Statement (all 3 activities)
- ✅ Inventory Management with SKU tracking
- ✅ Automatic synchronization across all reports
- ✅ Real-time calculations
- ✅ localStorage persistence
- ✅ Print support with clean layouts
- ✅ CSV export functionality
- ✅ Tax code management
- ✅ Category-based organization
- ✅ Quick-action buttons for inventory
- ✅ Retained earnings auto-calculation
- ✅ Professional UI with clear visual hierarchy

## 🔮 Future Enhancements

Potential additions:
- Cloud storage integration (Supabase, Firebase)
- Multi-user support with authentication
- Chart visualizations (trends, pie charts)
- Budget vs. actual comparisons
- Depreciation tracking for fixed assets
- Invoice generation
- Receipt upload and OCR
- Multi-currency support
- Report date range filtering
- Financial ratio calculations

## 📄 License

ISC

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Built for small businesses who need simple, effective financial management without the complexity of full accounting software.**
