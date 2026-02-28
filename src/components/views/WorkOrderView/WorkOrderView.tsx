import { Accordion } from "@/components/ui/Accordion";
import { TextField } from "@/components/ui/TextField";
import { SelectField } from "@/components/ui/SelectField";
import { ToggleField } from "@/components/ui/ToggleField";
import { FormContent } from "@/components/ui/FormContent";
import BtnActions from "@/components/ui/BtnActions";
import CustomBtn from "@/components/ui/CustomBtn";
import Image from "next/image";
import styles from "./WorkOrderView.module.css";
import { InfoCard } from "@/components/ui/InfoCard";

// --- Datos principales de la orden ---
const WORK_ORDER_BASIC = {
  titulo: "Reparación motor cinta NordicTrack 03",
  item: "Cinta de correr NordicTrack 03",
  sala: "Sala Fitness (1ª planta)",
  creadaPor: "Marta Gómez (Recepción)",
  asignadoA: "Juan Pérez (Técnico mantenimiento)",
  fechaCreacion: "10/10/2025 - 10:00",
  fechaLimite: "11/10/2025 - 17:00",
  ultimaActualizacion: "11/10/2025 - 12:30",
};
// --- Firmas y observaciones finales ---
const SIGNATURES = {
  tecnico: "10/10/2025 - 10:15",
  responsable: "11/10/2025 - 12:10",
  observaciones: `> Equipo probado y en funcionamiento normal.\n> Se recomienda mantenimiento preventivo en 30 días.`,
};

// --- Historial de cambios ---
const CHANGE_HISTORY = [
  {
    id: 1,
    paso: false,
    descripcion: "Desconectar equipo y verificar alimentación",
    resultado: { tipo: "ok", texto: "Correcto" },
  },
  {
    id: 2,
    paso: false,
    descripcion: "Medir voltaje del motor principal",
    resultado: { tipo: "valor", texto: "230V" },
  },
  {
    id: 3,
    paso: false,
    descripcion: "Sustituir fusible principal",
    resultado: { tipo: "ok", texto: "Hecho" },
  },
  {
    id: 4,
    paso: false,
    descripcion: "Verificar velocidad tras encendido",
    resultado: { tipo: "pendiente", texto: "Pendiente" },
  },
];

// --- Materiales usados ---
const USED_MATERIALS = [
  {
    codigo: "REP-045",
    descripcion: "REP-045",
    cantidad: 1,
    unidad: "ud",
    costo: "3.50 USD",
  },
  {
    codigo: "REP-045",
    descripcion: "REP-045",
    cantidad: 2,
    unidad: "m",
    costo: "3.50 USD",
  },
];

// --- Tiempo de ejecución ---
const EXECUTION_TIME = {
  inicio: "10/10/2025 - 10:15",
  fin: "11/10/2025 - 12:10",
  duracion: "1h 55m",
  tecnico: "Juan Pérez",
};

// --- Opciones de prioridad (no usadas aún) ---
const PRIORITY_OPTIONS = [
  { value: "baja", label: "Baja" },
  { value: "media", label: "Media" },
  { value: "alta", label: "Alta" },
];

// --- Tareas (no usadas aún) ---
const TASKS = [
  {
    id: 1,
    tarea: "Diagnóstico inicial",
    responsable: "Juan Pérez",
    estado: "Pendiente",
  },
  {
    id: 2,
    tarea: "Reparar motor",
    responsable: "Taller externo",
    estado: "Programada",
  },
];

export function WorkOrderView() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h2 className={styles.title}>ORDEN DE TRABAJO #OT-204</h2>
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
        <Accordion title="Información básica">
          <div className={styles.fields}>
            <div className={styles.infoGrid}>
              <div className={styles.infoRow}>
                <span>Título</span>
                <span>{WORK_ORDER_BASIC.titulo}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Ítem</span>
                <span>{WORK_ORDER_BASIC.item}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Sala</span>
                <span>{WORK_ORDER_BASIC.sala}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Creada por</span>
                <span>{WORK_ORDER_BASIC.creadaPor}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Asignado a</span>
                <span>{WORK_ORDER_BASIC.asignadoA}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Fecha de creación</span>
                <span>{WORK_ORDER_BASIC.fechaCreacion}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Fecha límite (SLA)</span>
                <span>{WORK_ORDER_BASIC.fechaLimite}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Última actualización</span>
                <span>{WORK_ORDER_BASIC.ultimaActualizacion}</span>
              </div>
            </div>
          </div>
        </Accordion>
        <Accordion title="Historial de cambios">
          <div className={styles.fields}>
            <div className={styles.itemsTableWrapper}>
              <table className={styles.itemsTable}>
                <thead>
                  <tr>
                    <th>Paso</th>
                    <th>Descripción</th>
                    <th>Resultado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {CHANGE_HISTORY.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <input type="checkbox" checked={row.paso} readOnly />
                      </td>
                      <td>{row.descripcion}</td>
                      <td>
                        {row.resultado.tipo === "ok" && (
                          <span className={styles.statusOk}>
                            {row.resultado.texto}
                          </span>
                        )}
                        {row.resultado.tipo === "pendiente" && (
                          <span className={styles.statusPending}>
                            {row.resultado.texto}
                          </span>
                        )}
                        {row.resultado.tipo === "valor" && row.resultado.texto}
                      </td>
                      <td>
                        <Image
                          src="/assets/more-vertical.png"
                          alt="Más"
                          width={14}
                          height={14}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Usuario y botón añadir */}
            <div className={styles.userRow}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                }}
              >
                <Image
                  src="/assets/camera.png"
                  alt="camera"
                  className={styles.userIcon}
                  width={20}
                  height={20}
                />
                <span className={styles.userName}>Marta Gómez</span>
              </div>
              <CustomBtn
                label="+Añadir"
                variant="secondary"
                type="button"
                width={78}
                gray
              />
            </div>
            {/* Notas adicionales */}
            <div className={styles.notesBox}>
              <span className={styles.notesLabel}>Notas adicionales:</span>
              <div className={styles.notesContent}>
                {
                  "El motor respondía intermitentemente; se recomienda revisar conectores internos."
                }
              </div>
            </div>
          </div>
        </Accordion>
        <Accordion title="Materiales usados">
          <div className={styles.materialsFrame}>
            <div className={styles.materialsTable}>
              <div className={styles.materialsHeader}>
                <span className={styles.colCodigo}>Código</span>
                <span className={styles.colDescripcion}>Descripción</span>
                <span className={styles.colCantidad}>Cant.</span>
                <span className={styles.colUnidad}>Unidad.</span>
                <span className={styles.colCosto}>Costo</span>
              </div>
              <div className={styles.materialsRows}>
                {USED_MATERIALS.map((row, idx) => (
                  <div className={styles.materialsRow} key={idx}>
                    <span className={styles.colCodigo}>{row.codigo}</span>
                    <span className={styles.colDescripcion}>
                      {row.descripcion}
                    </span>
                    <span className={styles.colCantidad}>{row.cantidad}</span>
                    <span className={styles.colUnidad}>{row.unidad}</span>
                    <span className={styles.colCosto}>{row.costo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Accordion>
        <Accordion title="Tiempo de ejecución">
          <div className={styles.executionSection}>
            <div className={styles.executionRow}>
              <span className={styles.executionLabel}>Inicio</span>
              <span className={styles.executionValue}>
                {EXECUTION_TIME.inicio}
              </span>
            </div>
            <div className={styles.executionRow}>
              <span className={styles.executionLabel}>Fin</span>
              <span className={styles.executionValue}>
                {EXECUTION_TIME.fin}
              </span>
            </div>
            <div className={styles.executionRow}>
              <span className={styles.executionLabel}>Duración total</span>
              <span className={styles.executionValue}>
                <b>{`**${EXECUTION_TIME.duracion}**`}</b>
              </span>
            </div>
            <div className={styles.executionRow}>
              <span className={styles.executionLabel}>Técnico</span>
              <span className={styles.executionValue}>
                {EXECUTION_TIME.tecnico}
              </span>
            </div>
            <div className={styles.executionBtnRow}>
              <button className={styles.executionBtn}>
                Registrar nuevo tiempo
              </button>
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
        {/* Firmas y observaciones finales */}
        <div className={styles.signSection}>
          <div className={styles.signRow}>
            <span className={styles.signLabel}>Firma del técnico</span>
            <span className={styles.signValue}>{SIGNATURES.tecnico}</span>
          </div>
          <div className={styles.signRow}>
            <span className={styles.signLabel}>Firma del responsable</span>
            <span className={styles.signValue}>{SIGNATURES.responsable}</span>
          </div>
          <div className={styles.signRow}>
            <span className={styles.signLabel}>Observaciones finales</span>
          </div>
          <div className={styles.signObsBox}>
            <span className={styles.signObsText}>
              {SIGNATURES.observaciones}
            </span>
          </div>
        </div>
        <BtnActions>
          <CustomBtn
            label="Completar y cerrar"
            variant="primary"
            type="submit"
            width={170}
          />
        </BtnActions>
      </FormContent>
    </div>
  );
}
