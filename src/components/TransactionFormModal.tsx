import { FormEvent, useEffect, useState } from "react";
import { Transaction, TransactionType } from "../types";

interface TransactionFormModalProps {
  open: boolean;
  initial?: Transaction | null;
  onClose: () => void;
  onSubmit: (data: Omit<Transaction, "id">) => void;
}

const DEFAULT_FORM: Omit<Transaction, "id"> = {
  date: new Date().toISOString().slice(0, 10),
  amount: 0,
  category: "",
  type: "expense",
  note: ""
};

function TransactionFormModal({ open, initial, onClose, onSubmit }: TransactionFormModalProps) {
  const [form, setForm] = useState<Omit<Transaction, "id">>(DEFAULT_FORM);

  useEffect(() => {
    if (initial) setForm({ ...initial });
    else setForm(DEFAULT_FORM);
  }, [initial, open]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.category.trim() || form.amount <= 0) return;
    onSubmit({ ...form, category: form.category.trim() });
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <h3>{initial ? "Edit Transaction" : "Add Transaction"}</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            x
          </button>
        </div>

        <div className="form-grid">
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              required
            />
          </label>
          <label>
            Amount
            <input
              type="number"
              min={1}
              value={form.amount || ""}
              onChange={(e) => setForm((prev) => ({ ...prev, amount: Number(e.target.value) }))}
              required
            />
          </label>
          <label>
            Category
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              placeholder="Groceries"
              required
            />
          </label>
          <label>
            Type
            <select
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value as TransactionType }))}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
        </div>

        <label>
          Note
          <textarea
            rows={3}
            value={form.note ?? ""}
            onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
            placeholder="Optional details..."
          />
        </label>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default TransactionFormModal;
