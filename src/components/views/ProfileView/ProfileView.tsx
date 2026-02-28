import { FormContent } from "@/components/ui/FormContent";
import { ToggleField } from "@/components/ui/ToggleField";
import { SelectField } from "@/components/ui/SelectField";
import styles from "./ProfileView.module.css";

const PROFILE = {
  nombre: "Pablo Victor",
  filial: "Reparto",
  email: "usuariodeprueb@gmail.com",
  telefono: "123",
  registrado: "04-10-2024",
  nacimiento: "21-07-2004",
  sexo: "Masculino",
  objetivo: "Incremento de masa muscular",
  activo: true,
  cliente: "prueba",
};

const CLIENT_OPTIONS = [{ value: "prueba", label: "Prueba" }];

export function ProfileView() {
  return (
    <div className={styles.root}>
      <FormContent>
        {/* Card principal con header integrado */}
        <div className={styles.card}>
          {/* Header usuario */}
          <div className={styles.userHeader}>
            <div className={styles.avatarCircle} />
            <div className={styles.userInfoBlock}>
              <div className={styles.userBadge}>
                <span className={styles.statusText}>Activo</span>
                <ToggleField
                  label=""
                  statusText=""
                  defaultChecked={PROFILE.activo}
                  onToggle={() => {}}
                />
              </div>
            </div>
          </div>

          <div className={styles.divider} />

          {/* Card datos */}
          <div className={styles.cardTitle}>Pablo Victor</div>

          <div className={styles.divider} />

          <div className={styles.infoGrid}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Filial/centro habitual</span>
              <span className={styles.infoValue}>{PROFILE.filial}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>E-mail</span>
              <span className={styles.infoValue}>{PROFILE.email}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Teléfono</span>
              <span className={styles.infoValue}>{PROFILE.telefono}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabelBold}>Registrado</span>
              <span className={styles.infoValue}>{PROFILE.registrado}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Fecha de nacimiento</span>
              <span className={styles.infoValue}>{PROFILE.nacimiento}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabelBold}>Sexo</span>
              <span className={styles.infoValue}>{PROFILE.sexo}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Objetivo</span>
              <span className={styles.infoValueMuted}>{PROFILE.objetivo}</span>
            </div>
          </div>
        </div>

        {/* Card etiquetas */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Etiquetas</div>
          <div className={styles.divider} />
          <div className={styles.infoGrid}>
            <div className={styles.infoColRow}>
              <span className={styles.infoLabelPurple}>Cliente</span>
              <SelectField
                label=""
                options={CLIENT_OPTIONS}
                defaultValue={PROFILE.cliente}
              />
            </div>
          </div>
        </div>
      </FormContent>
    </div>
  );
}
