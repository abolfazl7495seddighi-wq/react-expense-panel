import notFoundImage from "../../assets/images/not-found.svg";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <section className={styles.card}>
      <img className={styles.image} src={notFoundImage} alt="" />
      <p className={styles.text}>صفحه مورد نظر پیدا نشد!</p>
    </section>
  );
}

export default NotFoundPage;
