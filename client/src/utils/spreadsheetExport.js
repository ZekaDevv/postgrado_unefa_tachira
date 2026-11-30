import { triggerBlobDownload } from './fileDownload'
import { createZipBlob } from './zipBuilder'

const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1">
    <numFmt numFmtId="164" formatCode="0.00"/>
  </numFmts>
  <fonts count="2">
    <font><sz val="10"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E3A5F"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFE2E8F0"/></left>
      <right style="thin"><color rgb="FFE2E8F0"/></right>
      <top style="thin"><color rgb="FFE2E8F0"/></top>
      <bottom style="thin"><color rgb="FFE2E8F0"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="left" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
  </cellXfs>
</styleSheet>`

const WORKBOOK_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`

const ROOT_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`

const CONTENT_TYPES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function columnIndexToLetter(index) {
  let n = index + 1
  let result = ''
  while (n > 0) {
    const rem = (n - 1) % 26
    result = String.fromCharCode(65 + rem) + result
    n = Math.floor((n - 1) / 26)
  }
  return result
}

export function downloadXlsx({
  filename,
  sheetName = 'Reporte',
  columns,
  rows,
}) {
  const safeSheetName = escapeXml(String(sheetName).slice(0, 31))
  const lastColLetter = columnIndexToLetter(Math.max(0, columns.length - 1))
  const lastRowNum = rows.length + 1

  const colsXml = columns
    .map((col, idx) => {
      const width = col.width ?? Math.max(14, col.label.length + 4)
      return `<col min="${idx + 1}" max="${idx + 1}" width="${width}" customWidth="1"/>`
    })
    .join('')

  const headerCellsXml = columns
    .map((col, idx) => {
      const ref = `${columnIndexToLetter(idx)}1`
      return `<c r="${ref}" t="inlineStr" s="1"><is><t>${escapeXml(col.label)}</t></is></c>`
    })
    .join('')

  const bodyRowsXml = rows
    .map((row, rowIdx) => {
      const excelRowNum = rowIdx + 2
      const cellsXml = columns
        .map((col, colIdx) => {
          const ref = `${columnIndexToLetter(colIdx)}${excelRowNum}`
          const val = row[colIdx]
          if (
            (col.type === 'number' || col.type === 'decimal') &&
            val !== null &&
            val !== undefined &&
            val !== '' &&
            Number.isFinite(Number(val))
          ) {
            const styleIdx = col.type === 'decimal' ? 3 : 2
            return `<c r="${ref}" s="${styleIdx}"><v>${Number(val)}</v></c>`
          }
          return `<c r="${ref}" t="inlineStr" s="2"><is><t>${escapeXml(val ?? '')}</t></is></c>`
        })
        .join('')
      return `<row r="${excelRowNum}" ht="20" customHeight="1">${cellsXml}</row>`
    })
    .join('')

  const worksheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${headerCellsXml}</row>
    ${bodyRowsXml}
  </sheetData>
  <autoFilter ref="A1:${lastColLetter}${lastRowNum}"/>
</worksheet>`

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${safeSheetName}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`

  const blob = createZipBlob(
    [
      { name: '[Content_Types].xml', content: CONTENT_TYPES_XML },
      { name: '_rels/.rels', content: ROOT_RELS_XML },
      { name: 'xl/workbook.xml', content: workbookXml },
      { name: 'xl/_rels/workbook.xml.rels', content: WORKBOOK_RELS_XML },
      { name: 'xl/styles.xml', content: STYLES_XML },
      { name: 'xl/worksheets/sheet1.xml', content: worksheetXml },
    ],
    XLSX_MIME,
  )

  const finalName = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`
  triggerBlobDownload(blob, finalName)
}

export function downloadCsv({ filename, headers, rows, delimiter = ';' }) {
  const escapeCell = (value) => {
    const str = String(value ?? '')
    if (
      str.includes(delimiter) ||
      str.includes('"') ||
      str.includes('\n') ||
      str.includes('\r')
    ) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map(escapeCell).join(delimiter))
      .join('\r\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const finalName = filename.endsWith('.csv') ? filename : `${filename}.csv`
  triggerBlobDownload(blob, finalName)
}
