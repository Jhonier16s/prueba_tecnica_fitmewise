import { Accordion } from "@/components/ui/Accordion";
import { FormContent } from "@/components/ui/FormContent";
import BtnActions from "@/components/ui/BtnActions";
import CustomBtn from "@/components/ui/CustomBtn";
import Image from "next/image";
import styles from "./IncidentInfoView.module.css";
import { InfoCard } from "@/components/ui/InfoCard";

// ─── Datos de la incidencia ───────────────────────────────────────────────────
const INCIDENT = {
  descripcion:
    "El monitor reporta que la cinta NordicTrack 03 no enciende desde ayer. Al encender, muestra un pitido y pantalla negra. Posible fallo eléctrico o fusible interno.",
  responsable: "Juan Pérez (Técnico mantenimiento)",
  fechaCreacion: "10/10/2025 - 09:43",
  fechaSLA: "11/10/2025 - 17:00",
  ultimaActualizacion: "11/10/2025 - 10:15",
};

// ─── Comentarios ──────────────────────────────────────────────────────────────
const COMMENTS = [
  {
    id: 1,
    autor: "Marta Gómez (Recepción)",
    fecha: "10/10/2025 - 09:45",
    contenido: "Reporto incidencia tras ver que la cinta no responde.",
  },
  {
    id: 2,
    autor: "Juan Pérez (Técnico)",
    fecha: "10/10/2025 - 11:00",
    contenido:
      "Comprobando alimentación y fusible. Solicito repuesto motor interno.",
  },
  {
    id: 3,
    autor: "Marta Gómez",
    fecha: "10/10/2025 - 11:15",
    contenido: "Gracias Juan, deja aviso si necesitas cortar el suministro.",
  },
];

// ─── Historial de cambios ─────────────────────────────────────────────────────
const HISTORY_ROWS = [
  {
    id: 1,
    fecha: "10/10/2025 09:43",
    accion: "Creación de incidencia",
    usuario: "Marta Gómez",
  },
  {
    id: 2,
    fecha: "10/10/2025 09:43",
    accion: "Asignada a Juan Pérez",
    usuario: "Sistema",
  },
  {
    id: 3,
    fecha: "10/10/2025 09:43",
    accion: "Estado → En progreso",
    usuario: "Juan Pérez",
  },
  {
    id: 4,
    fecha: "10/10/2025 09:43",
    accion: "Comentario añadido",
    usuario: "Sistema",
  },
];

// ─── Tabla de accesos por evento ──────────────────────────────────────────────
const PERIOD_OPTIONS = [
  { value: "diario", label: "Diario" },
  { value: "semanal", label: "Semanal" },
  { value: "mensual", label: "Mensual" },
];

const EVENT_ACCESS_DATA = [
  {
    id: 1,
    tipo: "Clase grupal",
    evento: "Yoga matinal",
    accesos: 20,
  },
  {
    id: 2,
    tipo: "Entrenamiento",
    evento: "CrossFit avanzado",
    accesos: 15,
  },
  {
    id: 3,
    tipo: "Acceso libre",
    evento: "Sala musculación",
    accesos: 50,
  },
];

// ─── Componente ───────────────────────────────────────────────────────────────
export function IncidentInfoView() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h2 className={styles.title}>INCIDENCIA #INC-310</h2>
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
        <InfoCard
          rows={[
            {
              id: 1,
              name: "Sala",
              label: "Sala",
              value: "Sala Fitness",
              text: "",
              badge: undefined,
            },
            {
              id: 2,
              name: "Técnico",
              label: "Técnico",
              value: "",
              text: "",
              badge: { type: "error", text: "Crítica" },
            },
            {
              id: 3,
              name: "SLA",
              label: "SLA",
              value: "",
              text: "",
              badge: { type: "warning", text: "En progreso" },
            },
          ]}
        />
        {/* Descripción */}
        <Accordion title="Descripcion">
          <div className={styles.fields}>
            <div className={styles.extendedDescSection}>
              <div className={styles.extendedDescInput}>
                <span className={styles.extendedDescText}>
                  {INCIDENT.descripcion}
                </span>
              </div>
            </div>
          </div>
        </Accordion>

        {/* Responsable */}
        <Accordion title="RESPONSABLE">
          <div className={styles.fields}>
            <div className={styles.infoGrid}>
              <div className={styles.infoRow}>
                <span>Asignado a</span>
                <span className={styles.infoValue}>{INCIDENT.responsable}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Fecha de creación</span>
                <span className={styles.infoValue}>
                  {INCIDENT.fechaCreacion}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span>Fecha límite según SLA</span>
                <span className={styles.infoValue}>{INCIDENT.fechaSLA}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Última actualización</span>
                <span className={styles.infoValue}>
                  {INCIDENT.ultimaActualizacion}
                </span>
              </div>
            </div>
          </div>
        </Accordion>

        {/* Comentarios */}
        <Accordion title="Comentarios">
          <div className={styles.fields}>
            <div className={styles.commentsList}>
              {COMMENTS.map((comment) => (
                <div key={comment.id} className={styles.commentBlock}>
                  <div className={styles.commentHeader}>
                    <span className={styles.commentAuthor}>
                      {comment.autor}
                    </span>
                    <span className={styles.commentDate}>{comment.fecha}</span>
                  </div>
                  <div className={styles.commentContentBox}>
                    <span className={styles.commentContent}>
                      {comment.contenido}
                    </span>
                  </div>
                </div>
              ))}
              <div className={styles.commentInputBox}>
                <input
                  className={styles.commentInput}
                  type="text"
                  placeholder="Escribe un comentario..."
                  disabled
                />
              </div>
            </div>
          </div>
        </Accordion>

        {/* Medios */}
        <Accordion title="Medios">
          <div className={styles.mediaSection}>
            <div className={styles.imageUploadArea}>
              <div className={styles.uploadContent}>
                <Image
                  src="/assets/Upload.png"
                  alt="Subir"
                  className={styles.uploadIcon}
                  width={32}
                  height={32}
                />
                <div className={styles.uploadTextBox}>
                  <span className={styles.uploadText}>
                    Arrastra imágenes aquí o
                  </span>
                  <span className={styles.uploadLink}>busca archivos</span>
                </div>
              </div>
            </div>
            <div className={styles.imagePreviewRow}>
              <div className={styles.imagePreviewEmpty}>
                <Image
                  src="/assets/Image.png"
                  alt="Imagen vacía"
                  className={styles.imageIcon}
                  width={32}
                  height={32}
                />
              </div>
              <div className={styles.imagePreviewEmpty}>
                <Image
                  src="/assets/Image.png"
                  alt="Imagen vacía"
                  className={styles.imageIcon}
                  width={32}
                  height={32}
                />
              </div>
              <div className={styles.imageAddMore}>
                <Image
                  src="/assets/plus.png"
                  alt="Agregar"
                  className={styles.plusIcon}
                  width={24}
                  height={24}
                />
              </div>
            </div>
            <div className={styles.videoSection}>
              <span className={styles.videoLabel}>Video corto</span>
              <div className={styles.videoUploadArea}>
                <Image
                  src="/assets/video.png"
                  alt="Subir video"
                  className={styles.videoIcon}
                  width={24}
                  height={24}
                />
                <span className={styles.videoUploadText}>
                  Subir video (máx. 30s)
                </span>
              </div>
            </div>
          </div>
        </Accordion>

        {/* Historial de cambios */}
        <Accordion title="Historial de cambios">
          <div className={styles.historyTable}>
            <div className={styles.historyHeader}>
              <span className={styles.historyColFecha}>Fecha</span>
              <span className={styles.historyColAccion}>Acción</span>
              <span className={styles.historyColUsuario}>Usuario</span>
              <span className={styles.historyColMenu}></span>
            </div>
            <div className={styles.historyRows}>
              {HISTORY_ROWS.map((row) => (
                <div key={row.id} className={styles.historyRow}>
                  <span className={styles.historyColFecha}>{row.fecha}</span>
                  <span className={styles.historyColAccion}>{row.accion}</span>
                  <span className={styles.historyColUsuario}>
                    {row.usuario}
                  </span>
                  <span className={styles.historyColMenu}>
                    <Image
                      src="/assets/more-vertical.png"
                      alt="Más"
                      width={14}
                      height={14}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Accordion>

        <BtnActions>
          <CustomBtn
            label="Cambiar estado"
            variant="secondary"
            type="button"
            width={130}
            gray
          />
          <CustomBtn
            label="Reasignar"
            variant="secondary"
            type="button"
            width={90}
            gray
          />
          <CustomBtn
            label="Cerrar incidencia"
            variant="primary"
            type="button"
            width={140}
          />
        </BtnActions>
      </FormContent>
    </div>
  );
}
