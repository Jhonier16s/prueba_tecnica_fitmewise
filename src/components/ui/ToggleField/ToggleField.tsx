/**
 * ToggleField — Fila inline con label y toggle switch.
 *
 * Specs Figma: 387×24 (fill × hug).
 * Layout: label a la izquierda, texto de estado + toggle a la derecha.
 * El grupo derecho es 102×24 (hug × hug).
 */

'use client';

import { useState, useCallback } from 'react';
import styles from './ToggleField.module.css';

interface ToggleFieldProps {
  /** Texto del label (izquierda) */
  label: string;
  /** Texto que acompaña el toggle (ej: "Activo") */
  statusText?: string;
  /** Estado inicial del toggle */
  defaultChecked?: boolean;
  /** Callback al cambiar (opcional, para control externo) */
  onToggle?: (checked: boolean) => void;
  /** Label ligero: font-weight 400 y color #666666 */
  light?: boolean;
}

export function ToggleField({
  label,
  statusText = 'Activo',
  defaultChecked = true,
  onToggle,
  light = false,
}: ToggleFieldProps) {
  const [checked, setChecked] = useState(defaultChecked);

  const handleToggle = useCallback(() => {
    const next = !checked;
    setChecked(next);
    onToggle?.(next);
  }, [checked, onToggle]);

  return (
    <div className={styles.root}>
      <span className={`${styles.label} ${light ? styles.labelLight : ''}`}>{label}</span>
      <div className={styles.toggleGroup}>
        {statusText && <span className={styles.statusText}>{statusText}</span>}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          className={`${styles.track} ${checked ? styles.trackOn : ''}`}
          onClick={handleToggle}
        >
          <span className={styles.thumb} />
        </button>
      </div>
    </div>
  );
}
