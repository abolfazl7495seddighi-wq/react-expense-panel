import { useTransactions } from "../../context/TransactionContext";
import deleteIcon from "../../assets/icons/delete.svg";
import infoIcon from "../../assets/icons/info.svg";
import styles from "./TransactionTable.module.css";

const formatAmount = (amount) => amount.toLocaleString("fa-IR");

function DeleteButton({ onClick }) {
  return (
    <button className={styles.deleteButton} onClick={onClick} aria-label="حذف تراکنش">
      <img src={deleteIcon} alt="" width="20" height="20" />
    </button>
  );
}

function TransactionTable() {
  const { state, dispatch } = useTransactions();
  const transactions = state.transactions;

  const handleDelete = (id) => {
    dispatch({
      type: "DELETE_TRANSACTION",
      payload: id,
    });
  };

  if (transactions.length === 0) {
    return (
      <div className={styles.empty}>
        <img src={infoIcon} alt="" width="20" height="20" />
        <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
      </div>
    );
  }

  return (
    <>
      <table className={styles.table}>
        <colgroup>
          <col className={styles.dateColumn} />
          <col className={styles.amountColumn} />
          <col className={styles.amountColumn} />
          <col />
          <col className={styles.actionColumn} />
        </colgroup>
        <thead>
          <tr>
            <th>تاریخ</th>
            <th>درآمد (تومان)</th>
            <th>هزینه (تومان)</th>
            <th>شرح</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td className={styles.date}>{t.date}</td>
              <td className={`${styles.amount} ${styles.income}`}>
                {t.type === "income" && `+${formatAmount(t.amount)}`}
              </td>
              <td className={`${styles.amount} ${styles.expense}`}>
                {t.type === "expense" && `-${formatAmount(t.amount)}`}
              </td>
              <td>{t.description}</td>
              <td>
                <DeleteButton onClick={() => handleDelete(t.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className={styles.cards}>
        {transactions.map((t) => (
          <li className={styles.card} key={t.id}>
            <div className={styles.cardRow}>
              <span className={styles.date}>{t.date}</span>
              <span className={t.type === "income" ? styles.income : styles.expense}>
                <span dir="ltr">
                  {t.type === "income" ? "+" : "-"}
                  {formatAmount(t.amount)}
                </span>{" "}
                تومان
              </span>
            </div>
            <div className={styles.cardRow}>
              <span>{t.description}</span>
              <DeleteButton onClick={() => handleDelete(t.id)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TransactionTable;
