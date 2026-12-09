import { useRef, useState } from 'react'
import { Check, DatabaseBackup, Download, RotateCcw, Upload } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { FieldError } from '../../../../components/ui/FieldError'
import { Select } from '../../../../components/ui/Select'
import { ALCANCES_RESPALDO } from '../../constants/administracionConstants'
import {
  applyBackupSnapshot,
  collectSystemStorageSnapshot,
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
  const [statusMessage, setStatusMessage] = useState('')
  const [restoreError, setRestoreError] = useState('')
  const [pendingRestore, setPendingRestore] = useState(null)

  const ultimoRespaldo = respaldos[0] ?? null

  const handleGenerateBackup = () => {
    const result = createAndDownloadBackup({
      alcance,
      usuario: usuarioActual,
      observaciones: '',
    })
    onRegisterRespaldo({
      alcance,
      clavesIncluidas: result.clavesIncluidas,
      tamanoKb: result.tamanoKb,
      archivo: result.archivo,
      observaciones: 'Copia generada desde el panel de administración.',
    })
    setStatusMessage(
      `Respaldo generado y descargado (${result.archivo} · ${result.tamanoKb} KB).`,
    )
    setRestoreError('')
  }

  const handleDownloadFromHistory = (rsp) => {
    const result = createAndDownloadBackup({
      alcance: rsp.alcance,
      usuario: rsp.usuario,
      observaciones: rsp.observaciones ?? '',
    })
    setStatusMessage(`Descarga completada (${result.archivo}).`)
    setRestoreError('')
  }

  const handleRestoreFromHistory = (rsp) => {
    const { data, count } = collectSystemStorageSnapshot(rsp.alcance)
    setRestoreError('')
    setPendingRestore({
      fileName: rsp.archivo,
      metadata: {
        generatedAt: rsp.fechaHora,
        generatedBy: rsp.usuario,
        alcance: rsp.alcance,
        keys: Object.keys(data),
        storage: data,
        count,
      },
    })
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
      `Restauración aplicada correctamente (${restoredCount} conjuntos actualizados).`,
    )
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                Último Respaldo
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-ink tabular-nums">
                {ultimoRespaldo ? ultimoRespaldo.fechaHora : 'Sin registros'}
              </p>
            </div>
            {ultimoRespaldo && (
              <div>
                <p className="text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                  Archivo Vigente
                </p>
                <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                  {ultimoRespaldo.archivo}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={alcance}
              onChange={(e) => setAlcance(e.target.value)}
              aria-label="Tipo de respaldo a generar"
              className="w-full sm:w-64"
            >
              {ALCANCES_RESPALDO.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>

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
              className="whitespace-nowrap"
            >
              <Upload size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Cargar Archivo</span>
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={handleGenerateBackup}
              className="whitespace-nowrap"
            >
              <DatabaseBackup size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Generar Respaldo</span>
            </Button>
          </div>
        </div>

        <FieldError message={restoreError} className="mt-2" />

        {statusMessage && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-[var(--radius-md)] border border-edge bg-surface-subtle/50 px-3 py-2 text-xs font-medium text-ink"
          >
            <Check size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}
      </Card>

      <Card className="overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-surface-subtle text-xs font-semibold tracking-wider text-ink-secondary uppercase">
                <th className="px-4 py-3 whitespace-nowrap">Fecha y Hora</th>
                <th className="px-4 py-3">Archivo / Identificador</th>
                <th className="px-4 py-3 whitespace-nowrap">Tipo</th>
                <th className="px-4 py-3 whitespace-nowrap">Tamaño</th>
                <th className="px-4 py-3 whitespace-nowrap">Responsable</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {respaldos.map((rsp) => (
                <tr
                  key={rsp.id}
                  className="transition-colors hover:bg-surface-subtle/50"
                >
                  <td className="px-4 py-3.5 align-middle font-mono text-xs text-ink whitespace-nowrap tabular-nums">
                    {rsp.fechaHora}
                  </td>

                  <td className="px-4 py-3.5 align-middle">
                    <p className="font-mono text-xs font-semibold text-ink">
                      {rsp.archivo}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {rsp.id}
                    </p>
                  </td>

                  <td className="px-4 py-3.5 align-middle text-ink whitespace-nowrap">
                    {rsp.alcance}
                  </td>

                  <td className="px-4 py-3.5 align-middle font-mono text-xs text-ink whitespace-nowrap tabular-nums">
                    {rsp.tamanoKb} KB · {rsp.clavesIncluidas} conjuntos
                  </td>

                  <td className="px-4 py-3.5 align-middle font-mono text-xs text-ink-secondary whitespace-nowrap">
                    @{rsp.usuario}
                  </td>

                  <td className="px-4 py-3.5 text-right align-middle whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadFromHistory(rsp)}
                        title="Descargar respaldo"
                        aria-label={`Descargar respaldo ${rsp.archivo}`}
                      >
                        <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRestoreFromHistory(rsp)}
                        title="Restaurar respaldo"
                        aria-label={`Restaurar respaldo ${rsp.archivo}`}
                      >
                        <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    </div>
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
