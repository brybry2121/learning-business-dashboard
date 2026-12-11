// ============================
// BUSINESS AUTOMATION DASHBOARD
// Financial & Inventory Management System
// ============================

// Global business data structure
let businessData = {
  inventory: [],
  sales: [],
  incomeStatement: {
    revenues: [],
    purchases: [],
    operatingExpenses: [],
    taxes: [],
    otherIncome: [],
    otherExpenses: []
  },
  balanceSheet: {
    currentAssets: [],
    fixedAssets: [],
    currentLiabilities: [],
    longLiabilities: [],
    contributionCapital: [],
    otherCapital: [],
    retainedEarnings: 0
  },
  cashFlow: {
    operIn: [],
    operOut: [],
    invIn: [],
    invOut: [],
    finIn: [],
    finOut: []
  }
};

// ============================
// DATA PERSISTENCE
// ============================

function saveData() {
  try {
    localStorage.setItem('businessDashboardData', JSON.stringify(businessData));
  } catch (e) {
    console.error('Error saving data:', e);
  }
}

function loadData() {
  try {
    const stored = localStorage.getItem('businessDashboardData');
    if (stored) {
      businessData = JSON.parse(stored);
      // Ensure all required properties exist
      businessData.inventory = businessData.inventory || [];
      businessData.sales = businessData.sales || [];
      businessData.incomeStatement = businessData.incomeStatement || {};
      businessData.incomeStatement.revenues = businessData.incomeStatement.revenues || [];
      businessData.incomeStatement.purchases = businessData.incomeStatement.purchases || [];
      businessData.incomeStatement.operatingExpenses = businessData.incomeStatement.operatingExpenses || [];
      businessData.incomeStatement.taxes = businessData.incomeStatement.taxes || [];
      businessData.incomeStatement.otherIncome = businessData.incomeStatement.otherIncome || [];
      businessData.incomeStatement.otherExpenses = businessData.incomeStatement.otherExpenses || [];
      businessData.balanceSheet = businessData.balanceSheet || {};
      businessData.balanceSheet.currentAssets = businessData.balanceSheet.currentAssets || [];
      businessData.balanceSheet.fixedAssets = businessData.balanceSheet.fixedAssets || [];
      businessData.balanceSheet.currentLiabilities = businessData.balanceSheet.currentLiabilities || [];
      businessData.balanceSheet.longLiabilities = businessData.balanceSheet.longLiabilities || [];
      businessData.balanceSheet.contributionCapital = businessData.balanceSheet.contributionCapital || [];
      businessData.balanceSheet.otherCapital = businessData.balanceSheet.otherCapital || [];
      businessData.balanceSheet.retainedEarnings = businessData.balanceSheet.retainedEarnings || 0;
      businessData.cashFlow = businessData.cashFlow || {};
      businessData.cashFlow.operIn = businessData.cashFlow.operIn || [];
      businessData.cashFlow.operOut = businessData.cashFlow.operOut || [];
      businessData.cashFlow.invIn = businessData.cashFlow.invIn || [];
      businessData.cashFlow.invOut = businessData.cashFlow.invOut || [];
      businessData.cashFlow.finIn = businessData.cashFlow.finIn || [];
      businessData.cashFlow.finOut = businessData.cashFlow.finOut || [];
    }
  } catch (e) {
    console.error('Error loading data:', e);
  }
}

// ============================
// TAB NAVIGATION
// ============================

function initializeTabNavigation() {
  const navButtons = document.querySelectorAll('.navbar button');
  const tabSections = document.querySelectorAll('.tab-section');
  
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;
      
      // Update active states
      navButtons.forEach(b => b.classList.remove('active'));
      tabSections.forEach(t => t.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(tabName).classList.add('active');
    });
  });
}

// ============================
// INCOME STATEMENT
// ============================

function renderIncomeStatement() {
  const container = document.querySelector('.income-box');
  
  // Calculate totals
  const totalRevenue = businessData.incomeStatement.revenues.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalCOGS = businessData.incomeStatement.purchases.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const grossProfit = totalRevenue - totalCOGS;
  const totalOperatingExpenses = businessData.incomeStatement.operatingExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const operatingIncome = grossProfit - totalOperatingExpenses;
  const totalOtherIncome = businessData.incomeStatement.otherIncome.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOtherExpenses = businessData.incomeStatement.otherExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalTaxes = businessData.incomeStatement.taxes.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const netIncome = operatingIncome + totalOtherIncome - totalOtherExpenses - totalTaxes;
  
  let html = `
    <h2>Income Statement</h2>
    
    <div class="section-heading">Revenue</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.revenues.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('revenues', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="revenue-name" placeholder="Revenue source">
        <input type="number" id="revenue-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('revenues')">+ Add Revenue</button>
      </div>
      <div class="inc-subtotal">Total Revenue: $${totalRevenue.toFixed(2)}</div>
    </div>
    
    <div class="section-heading">Cost of Goods Sold (COGS)</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.purchases.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('purchases', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="purchases-name" placeholder="Cost/Purchase description">
        <input type="number" id="purchases-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('purchases')">+ Add COGS</button>
      </div>
      <div class="inc-subtotal red">Total COGS: $${totalCOGS.toFixed(2)}</div>
    </div>
    
    <div class="inc-row-highlight blue">Gross Profit: $${grossProfit.toFixed(2)}</div>
    
    <div class="section-heading">Operating Expenses</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.operatingExpenses.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('operatingExpenses', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="operatingExpenses-name" placeholder="Expense description">
        <input type="number" id="operatingExpenses-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('operatingExpenses')">+ Add Expense</button>
      </div>
      <div class="inc-subtotal red">Total Operating Expenses: $${totalOperatingExpenses.toFixed(2)}</div>
    </div>
    
    <div class="inc-row-highlight green">Operating Income: $${operatingIncome.toFixed(2)}</div>
    
    <div class="section-heading">Other Income & Expenses</div>
    <div class="addable-list-section">
      <div class="sub-heading">Other Income</div>
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.otherIncome.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('otherIncome', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="otherIncome-name" placeholder="Other income description">
        <input type="number" id="otherIncome-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('otherIncome')">+ Add Other Income</button>
      </div>
      
      <div class="sub-heading">Other Expenses</div>
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.otherExpenses.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('otherExpenses', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="otherExpenses-name" placeholder="Other expense description">
        <input type="number" id="otherExpenses-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('otherExpenses')">+ Add Other Expense</button>
      </div>
    </div>
    
    <div class="section-heading">Taxes</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.incomeStatement.taxes.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteIncomeItem('taxes', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="taxes-name" placeholder="Tax description">
        <input type="number" id="taxes-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addIncomeItem('taxes')">+ Add Tax</button>
      </div>
      <div class="inc-subtotal red">Total Taxes: $${totalTaxes.toFixed(2)}</div>
    </div>
    
    <div class="inc-row-final">Net Income: $${netIncome.toFixed(2)}</div>
    
    <div style="text-align: center; margin-top: 20px;">
      <button class="plus-btn" onclick="printReport('income')">🖨️ Print Report</button>
      <button class="plus-btn" onclick="exportToCSV('income')">📥 Export CSV</button>
    </div>
  `;
  
  container.innerHTML = html;
}

function addIncomeItem(category) {
  const nameInput = document.getElementById(`${category}-name`);
  const amountInput = document.getElementById(`${category}-amount`);
  
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  
  if (!name || isNaN(amount) || amount < 0) {
    alert('Please enter valid name and amount');
    return;
  }
  
  businessData.incomeStatement[category].push({ name, amount });
  
  nameInput.value = '';
  amountInput.value = '';
  
  saveData();
  syncFinancialStatements();
  renderIncomeStatement();
  renderBalanceSheet();
  renderCashFlow();
}

function deleteIncomeItem(category, index) {
  businessData.incomeStatement[category].splice(index, 1);
  saveData();
  syncFinancialStatements();
  renderIncomeStatement();
  renderBalanceSheet();
  renderCashFlow();
}

// ============================
// BALANCE SHEET
// ============================

function renderBalanceSheet() {
  const container = document.querySelector('.balance-box');
  
  // Calculate assets
  const totalCurrentAssets = businessData.balanceSheet.currentAssets.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalFixedAssets = businessData.balanceSheet.fixedAssets.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalAssets = totalCurrentAssets + totalFixedAssets;
  
  // Calculate liabilities
  const totalCurrentLiabilities = businessData.balanceSheet.currentLiabilities.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalLongLiabilities = businessData.balanceSheet.longLiabilities.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalLiabilities = totalCurrentLiabilities + totalLongLiabilities;
  
  // Calculate equity
  const totalContribCapital = businessData.balanceSheet.contributionCapital.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOtherCapital = businessData.balanceSheet.otherCapital.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const retainedEarnings = businessData.balanceSheet.retainedEarnings || 0;
  const totalEquity = totalContribCapital + totalOtherCapital + retainedEarnings;
  
  const liabilitiesAndEquity = totalLiabilities + totalEquity;
  const isBalanced = Math.abs(totalAssets - liabilitiesAndEquity) < 0.01;
  
  let html = `
    <h2>Balance Sheet</h2>
    
    <div class="section-heading">ASSETS</div>
    
    <div class="sub-heading">Current Assets</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.currentAssets.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('currentAssets', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="currentAssets-name" placeholder="Asset name (e.g., Cash, Inventory)">
        <input type="number" id="currentAssets-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('currentAssets')">+ Add Current Asset</button>
      </div>
      <div class="subtotal">Current Assets: $${totalCurrentAssets.toFixed(2)}</div>
    </div>
    
    <div class="sub-heading">Fixed Assets</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.fixedAssets.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('fixedAssets', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="fixedAssets-name" placeholder="Asset name (e.g., Equipment, Property)">
        <input type="number" id="fixedAssets-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('fixedAssets')">+ Add Fixed Asset</button>
      </div>
      <div class="subtotal">Fixed Assets: $${totalFixedAssets.toFixed(2)}</div>
    </div>
    
    <div class="total-row">Total Assets: $${totalAssets.toFixed(2)}</div>
    
    <div class="section-heading" style="margin-top: 30px;">LIABILITIES</div>
    
    <div class="sub-heading">Current Liabilities</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.currentLiabilities.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('currentLiabilities', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="currentLiabilities-name" placeholder="Liability name (e.g., Accounts Payable)">
        <input type="number" id="currentLiabilities-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('currentLiabilities')">+ Add Current Liability</button>
      </div>
      <div class="subtotal">Current Liabilities: $${totalCurrentLiabilities.toFixed(2)}</div>
    </div>
    
    <div class="sub-heading">Long-term Liabilities</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.longLiabilities.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('longLiabilities', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="longLiabilities-name" placeholder="Liability name (e.g., Long-term Loan)">
        <input type="number" id="longLiabilities-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('longLiabilities')">+ Add Long-term Liability</button>
      </div>
      <div class="subtotal">Long-term Liabilities: $${totalLongLiabilities.toFixed(2)}</div>
    </div>
    
    <div class="total-row">Total Liabilities: $${totalLiabilities.toFixed(2)}</div>
    
    <div class="section-heading" style="margin-top: 30px;">OWNER'S EQUITY</div>
    
    <div class="sub-heading">Contributed Capital</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.contributionCapital.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('contributionCapital', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="contributionCapital-name" placeholder="Capital contribution description">
        <input type="number" id="contributionCapital-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('contributionCapital')">+ Add Capital</button>
      </div>
      <div class="subtotal">Contributed Capital: $${totalContribCapital.toFixed(2)}</div>
    </div>
    
    <div class="sub-heading">Other Capital</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.balanceSheet.otherCapital.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteBalanceItem('otherCapital', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="otherCapital-name" placeholder="Other capital description">
        <input type="number" id="otherCapital-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addBalanceItem('otherCapital')">+ Add Other Capital</button>
      </div>
      <div class="subtotal">Other Capital: $${totalOtherCapital.toFixed(2)}</div>
    </div>
    
    <div class="addable-list-item" style="margin-top: 10px;">
      <span>Retained Earnings (Auto-calculated from Net Income)</span>
      <span class="amount">$${retainedEarnings.toFixed(2)}</span>
    </div>
    
    <div class="total-row">Total Owner's Equity: $${totalEquity.toFixed(2)}</div>
    
    <div class="total-row" style="margin-top: 20px;">Total Liabilities & Equity: $${liabilitiesAndEquity.toFixed(2)}</div>
    
    <div class="balance-status ${isBalanced ? 'balanced' : 'not-balanced'}">
      ${isBalanced ? '✓ Balance Sheet is Balanced' : '⚠ Balance Sheet is NOT Balanced'}
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <button class="plus-btn" onclick="printReport('balance')">🖨️ Print Report</button>
      <button class="plus-btn" onclick="exportToCSV('balance')">📥 Export CSV</button>
    </div>
  `;
  
  container.innerHTML = html;
}

function addBalanceItem(category) {
  const nameInput = document.getElementById(`${category}-name`);
  const amountInput = document.getElementById(`${category}-amount`);
  
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  
  if (!name || isNaN(amount) || amount < 0) {
    alert('Please enter valid name and amount');
    return;
  }
  
  businessData.balanceSheet[category].push({ name, amount });
  
  nameInput.value = '';
  amountInput.value = '';
  
  saveData();
  renderBalanceSheet();
}

function deleteBalanceItem(category, index) {
  businessData.balanceSheet[category].splice(index, 1);
  saveData();
  renderBalanceSheet();
}

// ============================
// CASH FLOW STATEMENT
// ============================

function renderCashFlow() {
  const container = document.querySelector('.cashflow-card');
  
  // Operating activities
  const totalOperIn = businessData.cashFlow.operIn.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOperOut = businessData.cashFlow.operOut.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const netOperating = totalOperIn - totalOperOut;
  
  // Investing activities
  const totalInvIn = businessData.cashFlow.invIn.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalInvOut = businessData.cashFlow.invOut.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const netInvesting = totalInvIn - totalInvOut;
  
  // Financing activities
  const totalFinIn = businessData.cashFlow.finIn.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalFinOut = businessData.cashFlow.finOut.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const netFinancing = totalFinIn - totalFinOut;
  
  const netCashChange = netOperating + netInvesting + netFinancing;
  
  let html = `
    <h2>Cash Flow Statement</h2>
    
    <div class="section-title">Operating Activities</div>
    
    <div class="cf-subtitle">Cash Inflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.operIn.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('operIn', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="operIn-name" placeholder="Operating inflow description">
        <input type="number" id="operIn-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('operIn')">+ Add Inflow</button>
      </div>
      <div class="subtotal">Total Operating Inflows: $${totalOperIn.toFixed(2)}</div>
    </div>
    
    <div class="cf-subtitle cf-out">Cash Outflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.operOut.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('operOut', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="operOut-name" placeholder="Operating outflow description">
        <input type="number" id="operOut-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('operOut')">+ Add Outflow</button>
      </div>
      <div class="subtotal">Total Operating Outflows: $${totalOperOut.toFixed(2)}</div>
    </div>
    
    <div class="cf-total-row">Net Cash from Operating Activities: $${netOperating.toFixed(2)}</div>
    
    <div class="section-title">Investing Activities</div>
    
    <div class="cf-subtitle">Cash Inflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.invIn.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('invIn', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="invIn-name" placeholder="Investing inflow description">
        <input type="number" id="invIn-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('invIn')">+ Add Inflow</button>
      </div>
      <div class="subtotal">Total Investing Inflows: $${totalInvIn.toFixed(2)}</div>
    </div>
    
    <div class="cf-subtitle cf-out">Cash Outflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.invOut.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('invOut', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="invOut-name" placeholder="Investing outflow description">
        <input type="number" id="invOut-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('invOut')">+ Add Outflow</button>
      </div>
      <div class="subtotal">Total Investing Outflows: $${totalInvOut.toFixed(2)}</div>
    </div>
    
    <div class="cf-total-row">Net Cash from Investing Activities: $${netInvesting.toFixed(2)}</div>
    
    <div class="section-title">Financing Activities</div>
    
    <div class="cf-subtitle">Cash Inflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.finIn.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('finIn', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="finIn-name" placeholder="Financing inflow description">
        <input type="number" id="finIn-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('finIn')">+ Add Inflow</button>
      </div>
      <div class="subtotal">Total Financing Inflows: $${totalFinIn.toFixed(2)}</div>
    </div>
    
    <div class="cf-subtitle cf-out">Cash Outflows</div>
    <div class="addable-list-section">
      <div class="addable-list">
        <ul>
          ${businessData.cashFlow.finOut.map((item, idx) => `
            <li class="addable-list-item">
              <span>${item.name}</span>
              <span>
                <span class="amount negative">$${Number(item.amount).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteCashFlowItem('finOut', ${idx})">×</button>
              </span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="input-row">
        <input type="text" id="finOut-name" placeholder="Financing outflow description">
        <input type="number" id="finOut-amount" placeholder="Amount" step="0.01">
        <button class="add-btn" onclick="addCashFlowItem('finOut')">+ Add Outflow</button>
      </div>
      <div class="subtotal">Total Financing Outflows: $${totalFinOut.toFixed(2)}</div>
    </div>
    
    <div class="cf-total-row">Net Cash from Financing Activities: $${netFinancing.toFixed(2)}</div>
    
    <div class="cf-final-total ${netCashChange < 0 ? 'negative' : ''}">
      Net Change in Cash: $${netCashChange.toFixed(2)}
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <button class="plus-btn" onclick="printReport('cashflow')">🖨️ Print Report</button>
      <button class="plus-btn" onclick="exportToCSV('cashflow')">📥 Export CSV</button>
    </div>
  `;
  
  container.innerHTML = html;
}

function addCashFlowItem(category) {
  const nameInput = document.getElementById(`${category}-name`);
  const amountInput = document.getElementById(`${category}-amount`);
  
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  
  if (!name || isNaN(amount) || amount < 0) {
    alert('Please enter valid name and amount');
    return;
  }
  
  businessData.cashFlow[category].push({ name, amount });
  
  nameInput.value = '';
  amountInput.value = '';
  
  saveData();
  renderCashFlow();
}

function deleteCashFlowItem(category, index) {
  businessData.cashFlow[category].splice(index, 1);
  saveData();
  renderCashFlow();
}

// ============================
// INVENTORY MANAGEMENT
// ============================

/**
 * Renders the inventory management dashboard
 * This function displays the inventory table with all items and provides
 * an interface for adding new items. When called, it optionally integrates
 * with inventoryActions.js (if loaded) to add action buttons (Sale, Expense, Loan, Tax).
 * 
 * @requires businessData Global data object
 * @optional addInventoryActionButtons Function from inventoryActions.js that adds action buttons
 */
function renderInventoryDashboard() {
  const container = document.querySelector('.dashboard-container');
  
  // Calculate inventory valuation
  const totalInventoryValue = businessData.inventory.reduce((sum, item) => 
    sum + (Number(item.unitCost || 0) * Number(item.availableQty || 0)), 0
  );
  
  const totalRetailValue = businessData.inventory.reduce((sum, item) => 
    sum + (Number(item.sellingPrice || 0) * Number(item.availableQty || 0)), 0
  );
  
  const potentialProfit = totalRetailValue - totalInventoryValue;
  
  let html = `
    <h2>Inventory Management</h2>
    
    <div class="info-panel">
      <strong>💡 Inventory Management Guide</strong>
      <p>Add inventory items below. Changes automatically update all financial statements:</p>
      <ul style="margin-left: 20px;">
        <li><strong>Income Statement:</strong> Sales update Revenue & COGS</li>
        <li><strong>Balance Sheet:</strong> Inventory value tracked as Current Asset</li>
        <li><strong>Cash Flow:</strong> Purchases/sales reflected in operating activities</li>
      </ul>
    </div>
    
    <div class="valuation-box">
      <div><strong>Total Inventory Value:</strong> <span class="valuation-result">$${totalInventoryValue.toFixed(2)}</span></div>
      <div><strong>Total Retail Value:</strong> <span class="valuation-result">$${totalRetailValue.toFixed(2)}</span></div>
      <div><strong>Potential Profit:</strong> <span class="valuation-result">$${potentialProfit.toFixed(2)}</span></div>
    </div>
    
    <h3>Add New Inventory Item</h3>
    <form id="inventory-form" onsubmit="addInventoryItem(event)">
      <div class="form-row">
        <input type="text" id="inv-sku" placeholder="SKU" maxlength="20" required>
        <input type="text" id="inv-name" placeholder="Item Name" required>
        <input type="number" id="inv-unitCost" placeholder="Unit Cost" step="0.01" min="0" required>
        <input type="number" id="inv-sellingPrice" placeholder="Selling Price" step="0.01" min="0" required>
        <input type="number" id="inv-availableQty" placeholder="Quantity" step="1" min="0" required>
      </div>
      <div class="form-row">
        <select id="inv-category" required>
          <option value="">-- Select Category --</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Office Supplies">Office Supplies</option>
          <option value="Food & Beverage">Food & Beverage</option>
          <option value="Clothing">Clothing</option>
          <option value="Raw Materials">Raw Materials</option>
          <option value="Other">Other</option>
        </select>
        <select id="inv-taxCode" required>
          <option value="">-- Select Tax Code --</option>
          <option value="STD">Standard (STD)</option>
          <option value="RED">Reduced (RED)</option>
          <option value="ZER">Zero-rated (ZER)</option>
          <option value="EXE">Exempt (EXE)</option>
        </select>
        <label style="display: flex; align-items: center; gap: 5px;">
          <input type="checkbox" id="inv-taxExempt">
          Tax Exempt
        </label>
        <button type="submit" class="add-btn">+ Add Item</button>
      </div>
    </form>
    
    <h3>Inventory List</h3>
    <div class="table-scroll">
      <table id="inventory-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Category</th>
            <th>Unit Cost</th>
            <th>Selling Price</th>
            <th>Quantity</th>
            <th>Total Value</th>
            <th>Tax Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${businessData.inventory.map((item, idx) => `
            <tr>
              <td>${item.sku || ''}</td>
              <td>${item.name || ''}</td>
              <td>${item.category || ''}</td>
              <td>$${Number(item.unitCost || 0).toFixed(2)}</td>
              <td>$${Number(item.sellingPrice || 0).toFixed(2)}</td>
              <td>${item.availableQty || 0}</td>
              <td>$${(Number(item.unitCost || 0) * Number(item.availableQty || 0)).toFixed(2)}</td>
              <td>${item.taxCode || ''}</td>
              <td>
                <button class="remove-btn" onclick="removeInventoryItem(${idx})">Remove</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    
    ${businessData.inventory.length === 0 ? '<p style="text-align: center; color: #888; margin-top: 20px;">No inventory items yet. Add your first item above!</p>' : ''}
    
    <div style="text-align: center; margin-top: 20px;">
      <button class="plus-btn" onclick="printReport('inventory')">🖨️ Print Inventory</button>
      <button class="plus-btn" onclick="exportToCSV('inventory')">📥 Export CSV</button>
    </div>
  `;
  
  container.innerHTML = html;
  
  // Optional: Call the function from inventoryActions.js if it exists
  // inventoryActions.js is an optional enhancement that adds Sale/Expense/Loan/Tax buttons
  // The dashboard works fully without it, but these buttons provide convenient shortcuts
  if (typeof addInventoryActionButtons === 'function') {
    addInventoryActionButtons();
  }
}

function addInventoryItem(event) {
  event.preventDefault();
  
  const item = {
    sku: document.getElementById('inv-sku').value.trim(),
    name: document.getElementById('inv-name').value.trim(),
    unitCost: parseFloat(document.getElementById('inv-unitCost').value),
    sellingPrice: parseFloat(document.getElementById('inv-sellingPrice').value),
    availableQty: parseInt(document.getElementById('inv-availableQty').value),
    category: document.getElementById('inv-category').value,
    taxCode: document.getElementById('inv-taxCode').value,
    taxExempt: document.getElementById('inv-taxExempt').checked,
    dateAdded: new Date().toISOString()
  };
  
  // Validate
  if (!item.sku || !item.name || isNaN(item.unitCost) || isNaN(item.sellingPrice) || isNaN(item.availableQty)) {
    alert('Please fill in all required fields correctly');
    return;
  }
  
  businessData.inventory.push(item);
  
  // Auto-update balance sheet - add inventory as current asset
  const inventoryValue = item.unitCost * item.availableQty;
  const existingInventoryAsset = businessData.balanceSheet.currentAssets.findIndex(a => a.name === 'Inventory');
  
  if (existingInventoryAsset >= 0) {
    businessData.balanceSheet.currentAssets[existingInventoryAsset].amount += inventoryValue;
  } else {
    businessData.balanceSheet.currentAssets.push({
      name: 'Inventory',
      amount: inventoryValue
    });
  }
  
  // Auto-update cash flow - inventory purchase as operating outflow
  businessData.cashFlow.operOut.push({
    name: `Inventory Purchase: ${item.name}`,
    amount: inventoryValue
  });
  
  saveData();
  syncFinancialStatements();
  
  // Re-render all sections
  renderInventoryDashboard();
  renderBalanceSheet();
  renderCashFlow();
  
  // Reset form
  document.getElementById('inventory-form').reset();
  
  alert('Inventory item added! All financial statements have been updated automatically.');
}

function removeInventoryItem(index) {
  if (!confirm('Are you sure you want to remove this inventory item?')) {
    return;
  }
  
  const item = businessData.inventory[index];
  const inventoryValue = item.unitCost * item.availableQty;
  
  // Remove from inventory
  businessData.inventory.splice(index, 1);
  
  // Update balance sheet - reduce inventory asset
  const existingInventoryAsset = businessData.balanceSheet.currentAssets.findIndex(a => a.name === 'Inventory');
  if (existingInventoryAsset >= 0) {
    businessData.balanceSheet.currentAssets[existingInventoryAsset].amount -= inventoryValue;
    if (businessData.balanceSheet.currentAssets[existingInventoryAsset].amount <= 0) {
      businessData.balanceSheet.currentAssets.splice(existingInventoryAsset, 1);
    }
  }
  
  saveData();
  syncFinancialStatements();
  renderInventoryDashboard();
  renderBalanceSheet();
  renderCashFlow();
}

// ============================
// SYNCHRONIZATION FUNCTIONS
// ============================

function syncFinancialStatements() {
  // Update retained earnings from net income
  const totalRevenue = businessData.incomeStatement.revenues.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalCOGS = businessData.incomeStatement.purchases.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOperatingExpenses = businessData.incomeStatement.operatingExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOtherIncome = businessData.incomeStatement.otherIncome.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalOtherExpenses = businessData.incomeStatement.otherExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalTaxes = businessData.incomeStatement.taxes.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  
  const grossProfit = totalRevenue - totalCOGS;
  const operatingIncome = grossProfit - totalOperatingExpenses;
  const netIncome = operatingIncome + totalOtherIncome - totalOtherExpenses - totalTaxes;
  
  businessData.balanceSheet.retainedEarnings = netIncome;
  
  // Sync inventory value to balance sheet
  const totalInventoryValue = businessData.inventory.reduce((sum, item) => 
    sum + (Number(item.unitCost || 0) * Number(item.availableQty || 0)), 0
  );
  
  const existingInventoryAsset = businessData.balanceSheet.currentAssets.findIndex(a => a.name === 'Inventory');
  if (existingInventoryAsset >= 0) {
    businessData.balanceSheet.currentAssets[existingInventoryAsset].amount = totalInventoryValue;
  } else if (totalInventoryValue > 0) {
    businessData.balanceSheet.currentAssets.push({
      name: 'Inventory',
      amount: totalInventoryValue
    });
  }
  
  saveData();
}

// ============================
// PRINT & EXPORT FUNCTIONS
// ============================

function printReport(reportType) {
  window.print();
}

function csvField(value) {
  const text = String(value ?? '');
  const safeText = typeof value === 'string' && /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

function exportToCSV(reportType) {
  let csvContent = '';
  let filename = '';
  
  if (reportType === 'income') {
    filename = 'income_statement.csv';
    csvContent = 'Income Statement\n\n';
    csvContent += 'Category,Description,Amount\n';
    
    csvContent += '\nRevenues\n';
    businessData.incomeStatement.revenues.forEach(item => {
      csvContent += `${csvField('Revenue')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nCost of Goods Sold\n';
    businessData.incomeStatement.purchases.forEach(item => {
      csvContent += `${csvField('COGS')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nOperating Expenses\n';
    businessData.incomeStatement.operatingExpenses.forEach(item => {
      csvContent += `${csvField('Operating Expense')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
  } else if (reportType === 'balance') {
    filename = 'balance_sheet.csv';
    csvContent = 'Balance Sheet\n\n';
    csvContent += 'Section,Item,Amount\n';
    
    csvContent += '\nAssets - Current\n';
    businessData.balanceSheet.currentAssets.forEach(item => {
      csvContent += `${csvField('Current Asset')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nAssets - Fixed\n';
    businessData.balanceSheet.fixedAssets.forEach(item => {
      csvContent += `${csvField('Fixed Asset')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nLiabilities - Current\n';
    businessData.balanceSheet.currentLiabilities.forEach(item => {
      csvContent += `${csvField('Current Liability')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nLiabilities - Long-term\n';
    businessData.balanceSheet.longLiabilities.forEach(item => {
      csvContent += `${csvField('Long-term Liability')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
  } else if (reportType === 'cashflow') {
    filename = 'cash_flow_statement.csv';
    csvContent = 'Cash Flow Statement\n\n';
    csvContent += 'Activity Type,Description,Amount\n';
    
    csvContent += '\nOperating - Inflows\n';
    businessData.cashFlow.operIn.forEach(item => {
      csvContent += `${csvField('Operating Inflow')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
    csvContent += '\nOperating - Outflows\n';
    businessData.cashFlow.operOut.forEach(item => {
      csvContent += `${csvField('Operating Outflow')},${csvField(item.name)},${csvField(item.amount)}\n`;
    });
    
  } else if (reportType === 'inventory') {
    filename = 'inventory_list.csv';
    csvContent = 'Inventory List\n\n';
    csvContent += 'SKU,Name,Category,Unit Cost,Selling Price,Quantity,Total Value,Tax Code,Tax Exempt\n';
    
    businessData.inventory.forEach(item => {
      const totalValue = item.unitCost * item.availableQty;
      csvContent += [
        item.sku,
        item.name,
        item.category,
        item.unitCost,
        item.sellingPrice,
        item.availableQty,
        totalValue,
        item.taxCode,
        item.taxExempt ? 'Yes' : 'No'
      ].map(csvField).join(',') + '\n';
    });
  }
  
  // Create download link
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// ============================
// INITIALIZATION
// ============================

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initializeTabNavigation();
  
  // Render all sections
  renderIncomeStatement();
  renderBalanceSheet();
  renderCashFlow();
  renderInventoryDashboard();
  
  // Show dashboard (skip authentication for now)
  document.getElementById('dashboard-content').style.display = 'block';
  document.getElementById('payment-box').style.display = 'none';
});