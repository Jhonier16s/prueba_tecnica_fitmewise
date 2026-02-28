import { Accordion } from "@/components/ui/Accordion";
import { TextField } from "@/components/ui/TextField";
import { SelectField } from "@/components/ui/SelectField";
import { ToggleField } from "@/components/ui/ToggleField";
import { TimeField } from "@/components/ui/TimeField";
import { FormContent } from "@/components/ui/FormContent";
import styles from "./NewPlanView.module.css";
import BtnActions from "@/components/ui/BtnActions";
import CustomBtn from "@/components/ui/CustomBtn";

const CICLO_OPTIONS = [
  { value: "fijo", label: "Fijo" },
  { value: "variable", label: "Variable" },
];

const PERIODICIDAD_OPTIONS = [
  { value: "mensual", label: "Mensual" },
  { value: "trimestral", label: "Trimestral" },
  { value: "semestral", label: "Semestral" },
  { value: "anual", label: "Anual" },
];

const CURRENCY_OPTIONS = [
  { value: "usd", label: "USD" },
  { value: "eur", label: "EUR" },
  { value: "mxn", label: "MXN" },
];

const CENTROS_OPTIONS = [{ value: "todos", label: "Todos los centros" }];

const INSTALACIONES_OPTIONS = [
  { value: "all", label: "Gimnasio, Piscina, Sauna, Clases grupales" },
];

const PERIOD_OPTIONS = [{ value: "smp", label: "Semana/Mes/Periodo" }];

const DAYS = [
  { key: "lun", label: "Lun" },
  { key: "mar", label: "Mar" },
  { key: "mie", label: "Mié" },
  { key: "jue", label: "Jue" },
  { key: "vie", label: "Vie" },
  { key: "sab", label: "Sáb" },
  { key: "dom", label: "Dom" },
];

const EVENT_ACCESS_DATA = [
  { tipo: "AD", evento: "Spinning", accesos: 2 },
  { tipo: "SP", evento: "Entrenamiento", accesos: 1 },
  { tipo: "ES", evento: "Tenis", accesos: 0 },
];

export function NewPlanView() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h2 className={styles.title}>Crear nuevo plan</h2>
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
        <Accordion title="Datos generales">
          <div className={styles.fields}>
            <TextField label="Nombre del plan" placeholder="Nombre" required />
            <TextField label="Descripción" placeholder="Descripción" required />
            <ToggleField label="Estado" statusText="Activo" defaultChecked />
          </div>
        </Accordion>

        <Accordion title="Precio y condiciones">
          <div className={styles.fields}>
            <TextField
              label="Precio base"
              placeholder="99.00"
              suffixOptions={CURRENCY_OPTIONS}
              suffixValue="usd"
            />

            <div className={styles.row}>
              <SelectField label="Ciclo" options={CICLO_OPTIONS} />
              <SelectField
                label="Periodicidad"
                options={PERIODICIDAD_OPTIONS}
              />
            </div>

            <TextField
              label="Límite de usuarios o familiares dependientes"
              placeholder="4"
            />

            <ToggleField
              label="Permite prorrateo en alta"
              statusText="Sí"
              defaultChecked
              light
            />

            <div className={styles.row}>
              <TextField
                label="Duración del descuento (periodos)"
                placeholder="3"
              />
              <TextField label="Descuento" placeholder="15%" />
            </div>

            <TextField
              label="Matrícula por defecto"
              placeholder="50.00"
              suffixOptions={CURRENCY_OPTIONS}
              suffixValue="usd"
            />
          </div>
        </Accordion>

        <Accordion title="Accesos y beneficios">
          <div className={styles.fields}>
            <SelectField label="Centros permitidos" options={CENTROS_OPTIONS} />
            <SelectField
              label="Acceso a instalaciones"
              options={INSTALACIONES_OPTIONS}
            />

            <ToggleField
              label="Todos los centros e instalaciones tienen los mismos horarios"
              defaultChecked
              light
            />

            {/* Horarios por día */}
            <div className={styles.scheduleGrid}>
              <span className={styles.scheduleHeader}>Días</span>
              <span className={styles.scheduleHeader}>Hora de inicio</span>
              <span className={styles.scheduleHeader}>Hora de fin</span>

              {DAYS.map((day) => (
                <div key={day.key} className={styles.scheduleRow}>
                  <span className={styles.dayBadge}>{day.label}</span>
                  <TimeField />
                  <TimeField />
                </div>
              ))}
            </div>

            {/* Beneficios incluidos */}
            <span className={styles.subHeader}>Beneficios incluidos</span>
            <ToggleField label="Planes de entrenamiento" defaultChecked light />
            <ToggleField
              label="Planes de nutrición"
              defaultChecked={false}
              light
            />

            <TextField label="Invitaciones a terceros" placeholder="2" />
            <TextField
              label="Accesos al centro"
              placeholder="4"
              suffixOptions={PERIOD_OPTIONS}
              suffixValue="smp"
              suffixBorderless
            />

            {/* Accesos a eventos */}
            <span className={styles.subHeader}>Accesos a eventos</span>
            <div className={styles.eventsScroll}>
              <table className={styles.eventsTable}>
                <thead>
                  <tr>
                    <th>
                      Tipo de
                      <br />
                      evento
                    </th>
                    <th>Evento</th>
                    <th colSpan={2}>
                      Accesos
                      <br />
                      permitidos
                    </th>
                    <th>Restricción</th>
                    <th>Horario</th>
                  </tr>
                </thead>
                <tbody>
                  {EVENT_ACCESS_DATA.map((row) => (
                    <tr key={row.tipo}>
                      <td>{row.tipo}</td>
                      <td>{row.evento}</td>
                      <td>{row.accesos}</td>
                      <td>
                        <select className={styles.periodSelect}>
                          {PERIOD_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td></td>
                      <td></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          </div>
        </Accordion>

        {/* Acciones */}
        <BtnActions>
          <CustomBtn label="Cancelar" variant="secondary" type="button" height={42} />
          <CustomBtn
            label="Crear plan"
            variant="primary"
            type="submit"
            width={120}
            height={42}
          />
        </BtnActions>
      </FormContent>
    </div>
  );
}
