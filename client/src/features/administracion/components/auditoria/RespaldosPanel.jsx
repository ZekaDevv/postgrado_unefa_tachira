import { useRef, useState } from 'react'
import {
  CheckCircle2,
  DatabaseBackup,
  Download,
  Upload,
} from 'lucide-react'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { FieldError } from '../../../../components/ui/FieldError'
import { Input } from '../../../../components/ui/Input'
import { Label } from '../../../../components/ui/Label'
import { Select } from '../../../../components/ui/Select'
import { ALCANCES_RESPALDO } from '../../constants/administracionConstants'
import {
  applyBackupSnapshot,
  createAndDownloadBackup,
  parseBackupJsonContent,
} from '../../utils/backupHelpers'
import { RestaurarRespaldoModal } from './RestaurarRespaldoModal'

export function RespaldosPanel({
  respaldos,
  usuarioActual,
  onRegisterRespaldo,
  onRegisterRestauracion,
}) {
  const fileInputRef = useRef(null)
  const [alcance, setAlcance] = useState(ALCANCES_RESPALDO[0])
  const [observaciones, setObservaciones] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [restoreError, setRestoreError] = useState('')
  const [pendingRestore, setPendingRestore] = useState(null)

  const handleGenerateBackup = () => {
    const result = createAndDownloadBackup({
      alcance,
      usuario: usuarioActual,
      observaciones,
    })
    onRegisterRespaldo({
      alcance,
      clavesIncluidas: result.clavesIncluidas,
      tamanoKb: result.tamanoKb,
      archivo: result.archivo,
      observaciones:
        observaciones.trim() || 'Copia generada desde el panel de administración.',
    })
    setObservaciones('')
    setStatusMessage(
      `Respaldo descargado correctamente (${result.archivo} · ${result.tamanoKb} KB).`,
    )
    setRestoreError('')
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setRestoreError('')
    setStatusMessage('')
    const reader = new FileReader()
    reader.onload = () => {
      const parsed = parseBackupJsonContent(String(reader.result ?? ''))
      if (!parsed.ok) {
        setRestoreError(parsed.error)
        return
      }
      setPendingRestore({
        fileName: file.name,
        metadata: parsed.metadata,
      })
    }
    reader.onerror = () => {
      setRestoreError('No fue posible leer el archivo seleccionado.')
    }
    reader.readAsText(file)
  }

  const handleConfirmRestore = () => {
    if (!pendingRestore) return
    const restoredCount = applyBackupSnapshot(pendingRestore.metadata.storage)
    onRegisterRestauracion({
      archivo: pendingRestore.fileName,
      alcance: pendingRestore.metadata.alcance,
      restoredCount,
    })
    setPendingRestore(null)
    setStatusMessage(
      `Restauración aplicada (${restoredCount} conjuntos actualizados). Recarga la página si deseas refrescar todos los módulos.`,
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand/10 text-brand">
              <DatabaseBackup size={18} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
                Generar Respaldo Institucional
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Exporta una copia en formato JSON con los catálogos, cuentas y registros almacenados.
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <Label htmlFor="rsp-alcance">Alcance del respaldo</Label>
              <Select
                id="rsp-alcance"
                value={alcance}
                onChange={(e) => setAlcance(e.target.value)}
                className="mt-1"
              >
                {ALCANCES_RESPALDO.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <Label htmlFor="rsp-obs">Observación de control (opcional)</Label>
              <Input
                id="rsp-obs"
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                placeholder="Ej. Cierre previo a actualización de períodos..."
                className="mt-1"
              />
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={handleGenerateBackup}
              className="w-full sm:w-auto"
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Generar y Descargar Respaldo</span>
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-4">
          <div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent-subtle text-accent">
                <Upload size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
                  Recuperación Controlada
                </h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  Carga un archivo de respaldo verificado del sistema para restaurar su estado previa confirmación.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[var(--radius-md)] border border-dashed border-edge-strong bg-surface-subtle/40 p-4">
              <p className="text-xs text-ink-secondary">
                Solo se aceptan archivos <span className="font-mono font-semibold text-ink">.json</span> generados por este módulo. Antes de aplicar cambios se mostrará un resumen del respaldo.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Seleccionar archivo de respaldo JSON"
              />
              <Button
                variant="secondary"
                size="md"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3"
              >
                <Upload size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Seleccionar Archivo de Respaldo</span>
              </Button>
              <FieldError message={restoreError} className="mt-2" />
            </div>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="mt-3 flex items-start gap-2 rounded-[var(--radius-md)] border border-success/25 bg-success-bg px-3 py-2 text-xs font-medium text-success"
            >
              <CheckCircle2
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <span>{statusMessage}</span>
            </div>
          )}
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-edge bg-surface-subtle/40 px-4 py-3">
          <h2 className="font-serif text-lg font-semibold tracking-tight text-ink">
            Historial de Respaldos Generados
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle/60 text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th className="px-4 py-3">Referencia y Fecha</th>
                <th className="px-4 py-3">Alcance y Archivo</th>
                <th className="px-4 py-3">Responsable</th>
                <th className="px-4 py-3">Tamaño</th>
                <th className="px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {respaldos.map((rsp) => (
                <tr
                  key={rsp.id}
                  className="transition-colors hover:bg-surface-subtle/40"
                >
                  <td className="px-4 py-3.5 align-top font-mono text-xs tabular-nums">
                    <p className="font-semibold text-ink">{rsp.id}</p>
                    <p className="mt-0.5 text-ink-muted">{rsp.fechaHora}</p>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="font-medium text-ink">{rsp.alcance}</p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {rsp.archivo}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 align-top font-mono text-xs text-ink-secondary">
                    @{rsp.usuario}
                  </td>
                  <td className="px-4 py-3.5 align-top font-mono text-xs text-ink tabular-nums">
                    {rsp.tamanoKb} KB · {rsp.clavesIncluidas} conj.
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <Badge
                      dotClassName="bg-success"
                      className="border-success/25 bg-success-bg text-success"
                    >
                      {rsp.estado}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <RestaurarRespaldoModal
        candidate={pendingRestore}
        onClose={() => setPendingRestore(null)}
        onConfirmRestore={handleConfirmRestore}
      />
    </div>
  )
}
