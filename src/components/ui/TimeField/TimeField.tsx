/**
 * TimeField — Campo compacto de hora con ícono de reloj.
 *
 * Renderiza un input de texto (formato HH:MM) con un SVG de reloj inline.
 * Se usa dentro de grids de horario (ej: sección "Accesos y beneficios").
 * Tamaño visual: fill × 36px (inline dentro de grid).
 */

import styles from './TimeField.module.css';

interface TimeFieldProps {
  /** Valor del campo (formato HH:MM) */
  value?: string;
  /** Callback de cambio */
  onChange?: (value: string) => void;
  /** Texto placeholder */
  placeholder?: string;
}

export function TimeField({
  value,
  onChange,
  placeholder = '00:00',
}: TimeFieldProps) {
  return (
    <div className={styles.root}>
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
      />
      <svg
        className={styles.icon}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="6.5" stroke="#9ca3af" strokeWidth="1.2" />
        <path
          d="M8 4.5V8L10.5 10"
          stroke="#9ca3af"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
