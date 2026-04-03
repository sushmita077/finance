import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";
import { SortField, SortOrder, Transaction } from "../types";
import { formatCurrency, formatDate } from "../utils/format";
import TransactionFormModal from "./TransactionFormModal";

function TransactionTable() {
  const {
    role,
    filteredTransactions,
    searchQuery,
    typeFilter,
    sortField,
    sortOrder,
    setSearchQuery,
    setTypeFilter,
    setSortField,
    setSortOrder,
    addTransaction,
    updateTransaction,
    deleteTransaction
  } = useDashboard();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const toggleSort = (field: SortField) => {
    if (sortField !== field) {
      setSortField(field);
      return;
    }
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const sortArrow = (field: SortField, order: SortOrder) => {
    if (sortField !== field) return "";
    return order === "asc" ? "(ASC)" : "(DESC)";
  };

  const openAdd = () => {
    setEditingTransaction(null);
    setModalOpen(true);
  };

  const openEdit = (txn: Transaction) => {
    setEditingTransaction(txn);
    setModalOpen(true);
  };

  return (
    <section className="panel">
      <div className="panel-header panel-header-row">
        <div>
          <h3>Transactions</h3>
          <p>Search, filter, and sort your entries</p>
        </div>
        {role === "admin" && (
          <button className="btn btn-primary" onClick={openAdd} type="button">
            Add Transaction
          </button>
        )}
      </div>

      <div className="table-controls">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by category, date, type..."
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as "all" | "income" | "expense")}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <div className="sort-actions">
          <button className="btn btn-secondary" type="button" onClick={() => toggleSort("date")}>
            Sort Date {sortArrow("date", sortOrder)}
          </button>
          <button className="btn btn-secondary" type="button" onClick={() => toggleSort("amount")}>
            Sort Amount {sortArrow("amount", sortOrder)}
          </button>
        </div>
      </div>

      {!filteredTransactions.length ? (
        <div className="empty table-empty">
          No transactions found. Try adjusting filters
          {role === "admin" ? " or add a new transaction." : "."}
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                {role === "admin" && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <tr key={txn.id}>
                  <td data-label="Date">{formatDate(txn.date)}</td>
                  <td data-label="Amount" className={txn.type === "income" ? "text-income" : "text-expense"}>
                    {formatCurrency(txn.amount)}
                  </td>
                  <td data-label="Category">{txn.category}</td>
                  <td data-label="Type">
                    <span className={`pill ${txn.type}`}>{txn.type}</span>
                  </td>
                  {role === "admin" && (
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button className="btn btn-secondary" onClick={() => openEdit(txn)} type="button">
                          Edit
                        </button>
                        <button className="btn btn-danger" onClick={() => deleteTransaction(txn.id)} type="button">
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TransactionFormModal
        open={modalOpen}
        initial={editingTransaction}
        onClose={() => setModalOpen(false)}
        onSubmit={(payload) => {
          if (editingTransaction) updateTransaction(editingTransaction.id, payload);
          else addTransaction(payload);
        }}
      />
    </section>
  );
}

export default TransactionTable;
