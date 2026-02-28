import styles from "./InfoCard.module.css";

interface Row {
  id: number;
  name: string;
  value: string;
  badge?: {
    type: "success" | "warning" | "error";
    text: string;
  };
  label: string;
  text: string;
}

interface InfoCardProps {
  rows: Row[];
}

export function InfoCard({ rows }: InfoCardProps) {
  return (
    <div className={styles.infoCard}>
      {rows.map((row, idx) => (
        <div key={idx} className={styles.infoCardRow}>
          <span className={styles.infoCardLabel}>{row.label}</span>
          {row.badge ? (
            <span className={styles[`badge${row.badge.type}`]}>
              {row.badge.text}
            </span>
          ) : (
            <span className={styles.infoCardValue}>{row.value}</span>
          )}
        </div>
      ))}
    </div>
  );
}
