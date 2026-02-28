/**
 * Accordion — Sección colapsable reutilizable.
 *
 * Patrón: componente no-controlado por defecto (gestiona su propio estado),
 * pero acepta `defaultOpen` para configurar el estado inicial.
 * Si en el futuro se necesita control externo, se añade `open` + `onToggle`
 * sin romper la API actual.
 *
 * UI: header clickeable con título + chevron rotable.
 * El children se renderiza condicionalmente.
 */

'use client';

import { useState, useCallback, type ReactNode } from 'react';
import styles from './Accordion.module.css';

interface AccordionProps {
  /** Texto que se muestra en el header */
  title: string;
  /** Contenido colapsable */
  children: ReactNode;
  /** Estado inicial — abierto por defecto */
  defaultOpen?: boolean;
}

export function Accordion({ title, children, defaultOpen = true }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <div className={styles.root}>
      <button
        type="button"
        className={styles.header}
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <span className={styles.title}>{title}</span>
        <svg
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12.5L10 7.5L15 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
}
