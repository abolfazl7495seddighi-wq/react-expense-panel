import { useState } from "react";
import { useTransactions } from "../../context/TransactionContext";
import calendarIcon from "../../assets/icons/calendar.svg";
import { toJalali } from "../../utils/date";
import styles from "./AddTransactionForm.module.css";

function AddTransactionForm({ onCancel }) {
  const { dispatch } = useTransactions();
  const [form, setForm] = useState({
    date: "",
    amount: "",
    type: "income",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || Number(form.amount) <= 0 || !form.description.trim()) {
      return;
    }

    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        id: Date.now(),
        date: toJalali(form.date),
        type: form.type,
        amount: Number(form.amount),
        description: form.description.trim(),
      },
    });

    setForm({
      date: "",
      amount: "",
      type: "income",
      description: "",
    });

    onCancel?.();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <label className={styles.row}>
          <span>تاریخ</span>
          <div className={styles.dateField}>
            <input
              className={styles.input}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
            <img className={styles.dateIcon} src={calendarIcon} alt="" width="18" height="18" />
          </div>
        </label>

        <label className={styles.row}>
          <span>مبلغ (تومان)</span>
          <input
            className={styles.input}
            type="number"
            name="amount"
            min="1"
            value={form.amount}
            onChange={handleChange}
            required
          />
        </label>

        <div className={styles.row}>
          <span>نوع تراکنش</span>
          <div className={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="type"
                value="income"
                checked={form.type === "income"}
                onChange={handleChange}
              />
              درآمد
            </label>
            <label>
              <input
                type="radio"
                name="type"
                value="expense"
                checked={form.type === "expense"}
                onChange={handleChange}
              />
              هزینه
            </label>
          </div>
        </div>

        <label className={styles.row}>
          <span>شرح</span>
          <input
            className={styles.input}
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelButton} onClick={onCancel}>
          انصراف
        </button>
        <button type="submit" className={styles.submitButton}>
          ثبت
        </button>
      </div>
    </form>
  );
}

export default AddTransactionForm;
