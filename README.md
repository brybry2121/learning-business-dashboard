# Financial & Inventory Dashboard

A browser-based dashboard for exploring financial reporting and inventory management. It brings an income statement, balance sheet, cash flow statement, and inventory list together in one interface.

## Project status

**Work in progress.** This project is intended for learning and demonstration. Some features are incomplete, particularly cross-statement synchronization and reporting exports. The improvement ideas below are proposals, not committed release dates.

Review the [current limitations](#current-limitations) before using it for business records.

## Practical dashboard walkthrough

See the LinkedIn project showcase for a practical view of the dashboard, its interface, and how the financial and inventory features work:

**[View the practical dashboard demonstration](https://lnkd.in/gnS__r8h)**

## What this project does

The dashboard helps users record inventory and financial information, calculate profitability and inventory value, and review business performance through four reports. It includes print and CSV export options and updates displayed totals as entries are made.

Some inventory actions also add information to financial statements. These connections are **not yet complete**, so related entries may still need to be recorded or reconciled manually.

## Current strengths

- **Financial reporting:** Income statement, balance sheet, and cash flow views with calculated totals.
- **Inventory management:** SKU, category, quantity, cost, selling price, and inventory valuation tracking.
- **Business insights:** Revenue, expenses, gross and net income, inventory value, and potential profit.
- **Accessible reporting:** Browser-based entry, printable reports, and CSV downloads.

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

Inventory rows also provide sale, expense, loan, and tax actions. Adding inventory records its cost as an inventory asset and an operating cash outflow. The tax action requires a tax-rate function that is not currently provided. Other cross-statement updates are incomplete; see [current limitations](#current-limitations).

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

The basic dashboard does not require an install or build step or external CDN assets. The repository also contains `package.json` dependencies and separate Stripe and Supabase integration files; these are not required to open the basic dashboard.

## Example workflow

1. In **Inventory Management**, add a product, its unit cost, selling price, quantity, category, and tax code.
2. In **Income Statement**, enter revenue, COGS, expenses, other income, and taxes as applicable.
3. In **Balance Sheet**, enter assets, liabilities, and capital, then review the balance indicator.
4. In **Cash Flow**, enter operating, investing, and financing transactions.
5. Review the numbers in each report and export or print the information you need.

### Example: recording an inventory sale

For a product costing **$40** and sold for **$55**, recording a sale of one unit adds **$55 revenue** and **$40 COGS** to the income statement and reduces the inventory quantity by one. This contributes **$15** to gross profit.

The action does not automatically add the cash inflow or refresh the balance sheet's inventory value and retained earnings. Review those figures and record or reconcile the missing information separately.

### Sample inventory

| SKU | Product | Category | Unit cost | Selling price | Quantity |
|---|---|---|---:|---:|---:|
| A1 | Computer | Electronics | $40 | $50 | 3 |
| A2 | Computer | Electronics | $44 | $55 | 4 |
| WIRE | Pen | Office Supplies | $2 | $4 | 4 |

For these sample rows, inventory cost totals **$304**, retail value totals **$386**, and potential profit is **$82**. These are illustrative figures, not data included by default.

## Data storage

Dashboard data is stored in the browser's `localStorage` and can persist between visits in the same browser and site context. It is not automatically shared across browsers or devices. Clearing browser storage can delete the data, so keep independent backups of important information.

## Current limitations

- **Statement synchronization is partial.** Adding inventory updates the inventory asset and operating cash outflow, but not every transaction updates every statement. For example, the inventory sale action records revenue and COGS and reduces quantity, but does not automatically record the sale as a cash inflow or refresh the inventory asset and retained earnings. Review and reconcile reports manually.
- **CSV exports are partial.** Income exports omit other income, other expenses, and taxes; balance sheet exports omit equity; cash flow exports include operating entries only. Review exported files before relying on them.
- **Storage and users:** Data is local to the browser, with no built-in backup, user accounts, or role-based access.
- **Integrations are not complete.** The Supabase client contains placeholder configuration, and the Stripe checkout example references a backend endpoint and placeholder key. The current dashboard initialization bypasses authentication.
- **Reporting and inventory tools:** There is no dedicated PDF generator, historical reporting, barcode scanning, low-stock alerts, supplier management, or purchase-order workflow. Browser print-to-PDF may be available.
- **Accounting and tax:** There is no general ledger, journal-entry or bank-reconciliation module, or dedicated accounts receivable/payable workflow. The inventory tax action depends on an undefined `getTaxRate` function. Results require independent review; this is not a substitute for accounting software or professional advice.

## Technology

- HTML, CSS, and vanilla JavaScript
- Browser `localStorage` for dashboard data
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

## Proposed improvements

The following are ideas for possible future work, not implemented features or committed release dates.

### High priority

- Complete and validate transaction synchronization, input validation, and automated tests.
- Expand CSV exports and add dedicated PDF reports and historical reporting.
- Add secure authentication, user roles, cloud database storage, and backups for multi-device access.
- Add visual analytics for revenue, expenses, inventory movement, cash flow, and profitability.

### Medium priority

- Add supplier records, purchase orders, and order history.
- Add low-stock notifications and barcode scanning.
- Build journal entries, a general ledger, and reconciliation workflows.

### Longer-term ideas

- Support multiple businesses and currencies.
- Expand tax calculations and reporting for sales tax, VAT, and GST.
- Explore inventory turnover, return on investment, sales forecasting, and AI-assisted insights.

Together, these improvements could help the project evolve toward a broader small-business management platform.

## Contributing

1. Fork the repository and create a feature branch.
2. Make and test your changes.
3. Open a pull request describing the changes.

## License

The project declares the ISC license in `package.json`.
