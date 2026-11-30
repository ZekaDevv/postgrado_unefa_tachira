import { getFormattedLongDate } from './fileDownload'

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Abre una ventana de impresión limpia con formato institucional horizontal.
 */
export function openPrintTableReport({ title, subtitle, columns, rows }) {
  const fechaLegible = getFormattedLongDate()

  const headerHtml = columns
    .map((col) => `<th>${escapeHtml(col.label)}</th>`)
    .join('')

  const bodyHtml = rows
    .map((row) => {
      const cells = columns
        .map((col, idx) => {
          const val = row[idx]
          const display =
            col.type === 'decimal' && typeof val === 'number'
              ? val.toFixed(2)
              : val
          const text = display === '' || display === null || display === undefined
            ? '—'
            : display
          return `<td>${escapeHtml(text)}</td>`
        })
        .join('')
      return `<tr>${cells}</tr>`
    })
    .join('')

  const printWindow = window.open('', '_blank', 'noopener,noreferrer')
  if (!printWindow) return

  printWindow.document.write(`<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
    <style>
      body { font-family: Arial, sans-serif; color: #0f172a; margin: 24px; font-size: 11px; }
      header { border-bottom: 2px solid #1e3a5f; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
      h1 { font-size: 16px; margin: 0; color: #1e3a5f; }
      p { margin: 2px 0 0; color: #475569; font-size: 10px; }
      table { width: 100%; border-collapse: collapse; }
      th { background: #1e3a5f; color: #ffffff; text-align: left; padding: 6px 8px; font-size: 10px; text-transform: uppercase; }
      td { border-bottom: 1px solid #e2e8f0; padding: 6px 8px; vertical-align: top; }
      tr:nth-child(even) td { background: #f8fafc; }
      @media print { @page { size: landscape; margin: 12mm; } }
    </style>
  </head>
  <body>
    <header>
      <div>
        <h1>Coordinación de Postgrado — UNEFA Núcleo Táchira</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
      <div style="text-align:right">
        <p><strong>Fecha:</strong> ${escapeHtml(fechaLegible)}</p>
        <p><strong>Registros:</strong> ${rows.length}</p>
      </div>
    </header>
    <table>
      <thead><tr>${headerHtml}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
  </body>
</html>`)
  printWindow.document.close()
  printWindow.focus()
  printWindow.print()
}
