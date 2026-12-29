import { useState } from "react";
import AddTransactionForm from "../../components/AddTransactionForm/AddTransactionForm";
import Modal from "../../components/Modal/Modal";
import TransactionTable from "../../components/TransactionTable/TransactionTable";
import plusIcon from "../../assets/icons/plus.svg";
import styles from "./ExpensesPage.module.css";

function ExpensesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h1 className={styles.title}>تراکنش‌ها</h1>
        <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
          <img src={plusIcon} alt="" width="20" height="20" />
          افزودن تراکنش
        </button>
      </header>

      <TransactionTable />

      {isModalOpen && (
        <Modal title="افزودن تراکنش" onClose={() => setIsModalOpen(false)}>
          <AddTransactionForm onCancel={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </section>
  );
}

export default ExpensesPage;
