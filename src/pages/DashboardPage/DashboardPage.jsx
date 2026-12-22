import { useTransactions } from "../../context/TransactionContext";
import styles from "./DashboardPage.module.css";

const formatAmount = (amount) => amount.toLocaleString("fa-IR");

function DashboardPage() {
  const { state } = useTransactions();
  const transactions = state.transactions;

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <section className={styles.card}>
      <h1 className={styles.title}>داشبورد</h1>

      <div className={styles.summary}>
        <div>
          <span>موجودی: </span>
          <strong dir="ltr">{formatAmount(balance)}</strong> تومان
        </div>
        <div>
          <span>کل درآمد: </span>
          <strong dir="ltr">{formatAmount(totalIncome)}</strong> تومان
        </div>
        <div>
          <span>کل هزینه: </span>
          <strong dir="ltr">{formatAmount(totalExpense)}</strong> تومان
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
