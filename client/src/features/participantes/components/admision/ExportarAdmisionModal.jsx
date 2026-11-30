import {
  ADMISION_EXPORT_COLUMNS,
  extractAdmisionColumnValue,
} from '../../utils/participantesExportConfigs'
import { ExportarParticipantesModal } from '../shared/ExportarParticipantesModal'

export function ExportarAdmisionModal({ isOpen, onClose, registros = [] }) {
  return (
    <ExportarParticipantesModal
      isOpen={isOpen}
      onClose={onClose}
      title="Exportar Admisión e Ingreso"
      description={
        <>
          Se exportarán <strong className="text-ink">{registros.length}</strong>{' '}
          registros según los filtros activos.
        </>
      }
      columnsConfig={ADMISION_EXPORT_COLUMNS}
      registros={registros}
      extractValue={extractAdmisionColumnValue}
      filePrefix="admision-ingreso"
      sheetName="Admisión e Ingreso"
      printTitle="Reporte de Admisión e Ingreso — UNEFA Táchira"
      printSubtitle="Reporte de Admisión e Ingreso de Postulantes"
    />
  )
}
