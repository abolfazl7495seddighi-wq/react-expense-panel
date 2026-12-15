import closeIcon from "../../assets/icons/close.svg";
import styles from "./Modal.module.css";

function Modal({ title, onClose, children }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.handle} />
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="بستن">
            <img src={closeIcon} alt="" width="20" height="20" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
