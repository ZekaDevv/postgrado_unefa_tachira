import {
  EGRESO_EXPORT_COLUMNS,
  extractEgresoColumnValue,
  extractMovimientoColumnValue,
  MOVIMIENTOS_EXPORT_COLUMNS,
} from '../../utils/participantesExportConfigs'
import { ExportarParticipantesModal } from '../shared/ExportarParticipantesModal'

export function ExportarMovimientosEgresoModal({
  isOpen,
  onClose,
  mode = 'movimientos',
  registros = [],
}) {
  const isEgreso = mode === 'egreso'

  return (
    <ExportarParticipantesModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Exportar ${isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos'}`}
      description={
        <>
          Se exportarán <strong className="text-ink">{registros.length}</strong>{' '}
          registros de la pestaña actual.
        </>
      }
      columnsConfig={
        isEgreso ? EGRESO_EXPORT_COLUMNS : MOVIMIENTOS_EXPORT_COLUMNS
      }
      registros={registros}
      extractValue={
        isEgreso ? extractEgresoColumnValue : extractMovimientoColumnValue
      }
      filePrefix={isEgreso ? 'egreso-grado' : 'movimientos-academicos'}
      sheetName={isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos'}
      printTitle={`Reporte de ${isEgreso ? 'Egreso y Grado' : 'Movimientos Académicos'} — UNEFA Táchira`}
      printSubtitle={`Reporte de ${isEgreso ? 'Candidatos a Grado y Egresados' : 'Movimientos Académicos'}`}
    />
  )
}
