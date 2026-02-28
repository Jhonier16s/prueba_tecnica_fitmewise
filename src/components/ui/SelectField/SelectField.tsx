/**
 * SelectField — Dropdown con label.
 *
 * Componente presentacional. Renderiza un <select> nativo estilizado.
 * Mismo patrón visual que TextField (label + control con fondo blanco).
 * Tamaño Figma: fill × 64 (hug con label + select de 36px).
 */

import styles from './SelectField.module.css';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  /** Texto del label */
  label: string;
  /** Opciones del dropdown */
  options: SelectOption[];
  /** Valor seleccionado (opcional, controlado) */
  value?: string;
  /** Valor inicial (no controlado) */
  defaultValue?: string;
  /** Callback de cambio (opcional) */
  onChange?: (value: string) => void;
  /** Oculta el borde del select */
  borderless?: boolean;
}

export function SelectField({
  label,
  options,
  value,
  defaultValue,
  onChange,
  borderless = false,
}: SelectFieldProps) {
  return (
    <div className={styles.root}>
      <label className={styles.label}>{label}</label>
      <select
        className={`${styles.select} ${borderless ? styles.selectBorderless : ''}`}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
