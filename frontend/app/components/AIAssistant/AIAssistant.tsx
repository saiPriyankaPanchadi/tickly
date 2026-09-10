import {
    LuArrowRight,
    LuSparkles,
  } from "react-icons/lu";
  
  import styles from "./AIAssistant.module.css";
  
  export default function AIAssistant() {
    return (
      <section className={styles.assistant}>
        <div className={styles.iconWrapper}>
          <LuSparkles />
        </div>
  
        <div className={styles.content}>
          <h2>Your AI Assistant</h2>
  
          <p>
            Need help planning your day?
            Let AI organize your tasks.
          </p>
        </div>
  
        <button
          type="button"
          className={styles.action}
        >
          <span>Ask AI</span>
          <LuArrowRight />
        </button>
      </section>
    );
  }