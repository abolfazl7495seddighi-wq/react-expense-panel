import { useEffect, useState } from "react";
import AddTransactionForm from "../../components/AddTransactionForm/AddTransactionForm";
import Modal from "../../components/Modal/Modal";
import TransactionTable from "../../components/TransactionTable/TransactionTable";
import plusIcon from "../../assets/icons/plus.svg";
import { loadTransactions, saveTransactions } from "../../utils/storage";
import styles from "./ExpensesPage.module.css";

function ExpensesPage() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
    setIsModalOpen(false);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h1 className={styles.title}>تراکنش‌ها</h1>
        <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
          <img src={plusIcon} alt="" width="20" height="20" />
          افزودن تراکنش
        </button>
      </header>

      <TransactionTable transactions={transactions} onDelete={handleDeleteTransaction} />

      {isModalOpen && (
        <Modal title="افزودن تراکنش" onClose={() => setIsModalOpen(false)}>
          <AddTransactionForm
            onSubmit={handleAddTransaction}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      )}
    </section>
  );
}

export default ExpensesPage;
