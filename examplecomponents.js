import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

const ExampleComponent = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('*');
      if (error) {
        console.error('Error fetching data:', error);
      } else {
        setTransactions(data);
      }
      setLoading(false);
    };
    fetchTransactions();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {transactions.map(tx => (
        <li key={tx.id}>{tx.description} - ${tx.amount}</li>
      ))}
    </ul>
  );
};

export default ExampleComponent;

// Initialize Supabase
const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co';
const supabaseKey = 'YOUR_PUBLIC_ANON_KEY';
const supabase = supabase.createClient(supabaseUrl, supabaseKey);
async function loadTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*');
  if (error) {
    console.error('Error loading transactions:', error);
    return;
  }
  // Do something with the data (e.g., display in your dashboard)
  console.log('Transactions:', data);
  // Example: put data in a table
  renderTransactions(data);
}

function renderTransactions(transactions) {
  const table = document.getElementById('transactions-table');
  table.innerHTML = '';
  transactions.forEach(tx => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${tx.id}</td><td>${tx.description}</td><td>${tx.amount}</td>`;
    table.appendChild(row);
  });
}
async function loadZohoInvoices() {
  const accessToken = 'YOUR_ZOHO_OAUTH_ACCESS_TOKEN'; // Secure this in production!
  const orgId = 'YOUR_ZOHO_ORG_ID';
  const response = await fetch(`https://books.zoho.com/api/v3/invoices?organization_id=${orgId}`, {
    headers: {
      'Authorization': `Zoho-oauthtoken ${accessToken}`
    }
  });
  const json = await response.json();
  console.log('Zoho Invoices:', json.invoices);
  // Render or process the invoices as needed
}
// Call the function when the page loads or on a button click
loadTransactions();