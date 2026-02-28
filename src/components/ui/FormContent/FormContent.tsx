/**
 * FormContent — Contenedor padre de formularios (435px).
 *
 * Wrapper que establece el ancho de diseño Figma (435px),
 * centrado dentro del MobileFrame (480px).
 * Gap de 10px entre hijos (accordions).
 */

import styles from './FormContent.module.css';

interface FormContentProps {
  children: React.ReactNode;
}

export function FormContent({ children }: FormContentProps) {
  return <div className={styles.root}>{children}</div>;
}
