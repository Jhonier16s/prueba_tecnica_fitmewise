/**
 * MobileFrame — Wrapper visual que simula un viewport mobile.
 *
 * Decisión: componente presentacional puro.
 * Recibe children y los renderiza dentro de un frame con
 * dimensiones fijas (480px ancho) y scroll vertical interno.
 * Visualmente aísla cada view como si fuera un dispositivo real.
 */

import type { ReactNode } from 'react';
import styles from './MobileFrame.module.css';

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}
