"use client";

import { VIEWS } from "@/types/views";
import { useActiveView } from "@/hooks/useActiveView";
import { MobileFrame } from "@/components/ui/MobileFrame";
import { ViewRenderer } from "@/components/ViewRenderer";
import styles from "./page.module.css";

export default function ShowcasePage() {
  const { activeView, navigate } = useActiveView();

  return (
    <main className={styles.showcase}>
      <header className={styles.header}>
        <h1 className={styles.title}>Prueba Técnica Fitmewise</h1>
        <p className={styles.subtitle}>
          Prueba técnica React + TypeScript — Replicación de componentes de
          Figma basado en requerimientos específicos
        </p>
      </header>

      <nav className={styles.nav}>
        {VIEWS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className={`${styles.navButton} ${activeView === key ? styles.navButtonActive : ""}`}
            onClick={() => navigate(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <section className={styles.frame}>
        <MobileFrame>
          <ViewRenderer activeView={activeView} />
        </MobileFrame>
      </section>
    </main>
  );
}
