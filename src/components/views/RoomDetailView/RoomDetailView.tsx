import { Accordion } from "@/components/ui/Accordion";
import { TextField } from "@/components/ui/TextField";
import { SelectField } from "@/components/ui/SelectField";
import { ToggleField } from "@/components/ui/ToggleField";
import { FormContent } from "@/components/ui/FormContent";
import BtnActions from "@/components/ui/BtnActions";
import CustomBtn from "@/components/ui/CustomBtn";
import styles from "./RoomDetailView.module.css";

const ROOM_INFO = {
  planta: "1",
  qr: "S-001",
  estado: "En revisión",
};

const ITEMS = [
  {
    item: "Cinta 03",
    categoria: "Fitness Machines",
    estado: "Falla",
    estadoColor: "#FFD6D6",
    ultimoPM: "12/09/2025",
  },
  {
    item: "Aire 02",
    categoria: "HVAC",
    estado: "OK",
    estadoColor: "#D6FFD9",
    ultimoPM: "12/09/2025",
  },
];

export function RoomDetailView() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h2 className={styles.title}>Detalle de la sala</h2>
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Cerrar"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>

      <FormContent>
        <Accordion title="Sala Fitness">
          <div className={styles.fields}>
            <div className={styles.infoGrid}>
              <div className={styles.infoRow}>
                <span>Planta</span>
                <span>{ROOM_INFO.planta}</span>
              </div>
              <div className={styles.infoRow}>
                <span>QR</span>
                <span>{ROOM_INFO.qr}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Estado</span>
                <span>
                  <span className={styles.statusReview}>
                    {ROOM_INFO.estado}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </Accordion>

        <Accordion title="Listado de items en la sala">
          <div className={styles.fields}>
            <div className={styles.itemsTableWrapper}>
              <table className={styles.itemsTable}>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Categoría</th>
                    <th>Estado</th>
                    <th>Último PM</th>
                  </tr>
                </thead>
                <tbody>
                  {ITEMS.map((row, idx) => (
                    <tr key={row.item}>
                      <td>{row.item}</td>
                      <td>{row.categoria}</td>
                      <td>
                        <span
                          className={
                            row.estado === "OK"
                              ? styles.statusOk
                              : styles.statusFail
                          }
                        >
                          {row.estado}
                        </span>
                      </td>
                      <td>{row.ultimoPM}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Accordion>
        <BtnActions>
          <CustomBtn label="+ Añadir item" variant="secondary" type="button" width={144} gray/>
          <CustomBtn label="Crear incidencia" variant="primary" type="button" width={167}/>
        </BtnActions>
      </FormContent>
    </div>
  );
}
