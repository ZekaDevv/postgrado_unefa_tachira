import {
  extractTrayectoriaColumnValue,
  TRAYECTORIA_EXPORT_COLUMNS,
} from '../../utils/participantesExportConfigs'
import { ExportarParticipantesModal } from '../shared/ExportarParticipantesModal'

export function ExportarTrayectoriaModal({ isOpen, onClose, registros = [] }) {
  return (
    <ExportarParticipantesModal
      isOpen={isOpen}
      onClose={onClose}
      title="Exportar Trayectoria Académica"
      description={
        <>
          Se exportarán <strong className="text-ink">{registros.length}</strong>{' '}
          participantes según los filtros actuales.
        </>
      }
      columnsConfig={TRAYECTORIA_EXPORT_COLUMNS}
      registros={registros}
      extractValue={extractTrayectoriaColumnValue}
      filePrefix="trayectoria-academica"
      sheetName="Trayectoria Académica"
      printTitle="Reporte de Trayectoria Académica — UNEFA Táchira"
      printSubtitle="Reporte de Trayectoria Académica de Participantes"
      helperNote={
        <>
          <strong className="text-ink">Excel (.xlsx)</strong> incluye
          encabezados institucionales, filtros automáticos y formato numérico
          listo para trabajar en Microsoft Excel o LibreOffice Calc.
        </>
      }
    />
  )
}
