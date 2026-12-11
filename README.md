# Financial & Inventory Dashboard

A browser-based dashboard for exploring financial reporting and inventory management. It brings an income statement, balance sheet, cash flow statement, and inventory list together in one interface.

This project is intended for learning and demonstration. Review the [current limitations](#current-limitations) before using it for business records.

## Features

### Income statement

Enter revenue, cost of goods sold (COGS), operating expenses, other income and expenses, and taxes. The dashboard calculates gross profit, operating income, and net income.

```text
Gross profit     = Revenue - COGS
Operating income = Gross profit - Operating expenses
Net income       = Operating income + Other income - Other expenses - Taxes
```

For example, revenue of **$260** and COGS of **$200**, with no other income or expenses, produce gross profit and net income of **$60**.

### Balance sheet

Record current and fixed assets, current and long-term liabilities, and owner contributions. The dashboard displays retained earnings and checks the accounting equation:

```text
Assets = Liabilities + Owner's equity
```

### Cash flow

Enter inflows and outflows for operating, investing, and financing activities. The dashboard calculates a net amount for each category and the overall change in cash.

### Inventory management

Add products with an SKU, name, category, unit cost, selling price, quantity, tax code, and tax-exempt status. The dashboard shows inventory cost value, retail value, and potential profit based on the entered quantities and prices.

Inventory rows also provide sale, expense, loan, and tax actions. Adding inventory records its cost as an inventory asset and an operating cash outflow. Some other cross-statement updates are incomplete; see [current limitations](#current-limitations).

### Reporting

Each section includes print and CSV export buttons. The browser's print dialog can also be used to save a PDF where supported. Financial-statement CSV exports currently include only selected categories.

## Getting started

1. Clone the repository:

   ```bash
   git clone https://github.com/brybry2121/learning-business-dashboard.git
   cd learning-business-dashboard
   ```

2. Open `index.html` in a modern browser.
3. Use the tabs to enter financial information and inventory items.
4. Review the displayed totals, then use **Print** or **Export CSV** when needed.

The basic dashboard does not require an install or build step. The page loads third-party scripts and styles from CDNs, so an internet connection is needed to retrieve those resources. The repository also contains `package.json` dependencies and separate Stripe and Supabase integration files; these are not required to open the basic dashboard.

## Example workflow

1. In **Inventory Management**, add a product, its unit cost, selling price, quantity, category, and tax code.
2. In **Income Statement**, enter revenue, COGS, expenses, other income, and taxes as applicable.
3. In **Balance Sheet**, enter assets, liabilities, and capital, then review the balance indicator.
4. In **Cash Flow**, enter operating, investing, and financing transactions.
5. Review the numbers in each report and export or print the information you need.

## Data storage

Dashboard data is stored in the browser's `localStorage` and can persist between visits in the same browser and site context. It is not automatically shared across browsers or devices. Clearing browser storage can delete the data, so keep independent backups of important information.

## Current limitations

- **Statement synchronization is partial.** Adding inventory updates the inventory asset and operating cash outflow, but not every transaction updates every statement. For example, the inventory sale action records revenue and COGS and reduces quantity, but does not automatically record the sale as a cash inflow or refresh the inventory asset and retained earnings. Review and reconcile reports manually.
- **CSV exports are partial.** Income exports omit other income, other expenses, and taxes; balance sheet exports omit equity; cash flow exports include operating entries only. Review exported files before relying on them.
- **Integrations are not complete.** The Supabase client contains placeholder configuration, and the Stripe checkout example references a backend endpoint and placeholder key. The current dashboard initialization bypasses authentication.
- **Accounting and tax results require independent review.** This is not a substitute for accounting software or professional advice.

## Technology

- HTML, CSS, and vanilla JavaScript
- Browser `localStorage` for dashboard data
- CDN-hosted Chart.js-related scripts and Font Awesome styles
- Browser print and CSV downloads for reporting

## Project structure

```text
learning-business-dashboard/
├── index.html                 # Dashboard entry point
├── dashboard.css              # Dashboard styles
├── dashboard.js               # Forms, calculations, storage, and exports
├── inventoryActions.js        # Inventory action handlers
├── updateLinkedStatements.js  # Additional statement synchronization helpers
├── linkstatus.js              # Statement link-status helper
├── stripe-checkout.js         # Stripe checkout example
├── supabaseClient.js          # Supabase client placeholder
├── success.html               # Payment success page
├── package.json               # Project metadata and dependencies
└── README.md
```

## Future improvements

- Complete and validate cross-statement transaction synchronization.
- Export every financial statement category and total.
- Add automated tests and improve input validation.
- Add secure authentication, cloud storage, and multi-user support.
- Explore low-stock alerts, sales analytics, and forecasting.

## Contributing

1. Fork the repository and create a feature branch.
2. Make and test your changes.
3. Open a pull request describing the changes.

## License

The project declares the ISC license in `package.json`.
