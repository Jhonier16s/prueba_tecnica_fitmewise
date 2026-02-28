/**
 * TextField — Input con label y soporte de campo requerido.
 *
 * Componente presentacional puro. No gestiona estado de formulario.
 * El consumidor pasa value/onChange si necesita controlarlo.
 * Tamaño basado en Figma: 387×64 (width fill del parent, height fija).
 */

import styles from "./TextField.module.css";

interface SuffixOption {
  value: string;
  label: string;
}

interface TextFieldProps {
  /** Texto del label */
  label: string;
  /** Placeholder del input */
  placeholder?: string;
  /** Muestra asterisco rojo si es requerido */
  required?: boolean;
  /** Opciones del select integrado al final del input (ej: monedas) */
  suffixOptions?: SuffixOption[];
  /** Valor seleccionado del suffix select */
  suffixValue?: string;
  /** Callback al cambiar el suffix select */
  onSuffixChange?: (value: string) => void;
  /** Oculta el borde izquierdo del suffix select */
  suffixBorderless?: boolean;
  /** Convierte el input en un textarea con altura ajustable */
  textarea?: boolean;
  /** Número de filas para el textarea (si textarea=true) */
  rows?: number;
  /** Valor controlado (opcional) */
  value?: string;
  /** Callback de cambio (opcional) */
  onChange?: (value: string) => void;
}

export function TextField({
  label,
  placeholder,
  required = false,
  textarea = false,
  rows = 3,
  suffixOptions,
  suffixValue,
  onSuffixChange,
  suffixBorderless = false,
  value,
  onChange,
}: TextFieldProps) {
  return (
    <div className={styles.root}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.asterisk}>*</span>}
      </label>
      <div className={styles.inputWrapper}>
        {textarea ? (
          <textarea
            className={styles.inputtextarea}
            placeholder={placeholder}
            defaultValue={value}
            onChange={onChange ? (e) => onChange(e.target.value) : undefined}
            rows={rows}
          />
        ) : (
          <input
            type="text"
            className={styles.input}
            placeholder={placeholder}
            defaultValue={value}
            onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          />
        )}
        {suffixOptions && (
          <select
            className={`${styles.suffixSelect} ${suffixBorderless ? styles.suffixSelectBorderless : ""}`}
            defaultValue={suffixValue}
            onChange={
              onSuffixChange ? (e) => onSuffixChange(e.target.value) : undefined
            }
          >
            {suffixOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
