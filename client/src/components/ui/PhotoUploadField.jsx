import { useId, useRef, useState } from 'react'
import { Camera, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { FieldError } from './FieldError'
import { PersonAvatar } from './PersonAvatar'

const MAX_DIMENSION = 320

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('El archivo no es una imagen válida.'))
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height))
        const width = Math.max(1, Math.round(img.width * scale))
        const height = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result ?? ''))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = String(reader.result ?? '')
    }
    reader.readAsDataURL(file)
  })
}

export function PhotoUploadField({
  value,
  name,
  onChange,
  label = 'Fotografía de perfil',
  helperText = 'Formatos JPG, PNG o WebP. Se ajustará automáticamente para la ficha.',
}) {
  const inputId = useId()
  const fileInputRef = useRef(null)
  const [error, setError] = useState('')

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Selecciona un archivo de imagen válido (JPG, PNG o WebP).')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('La imagen no debe superar los 5 MB.')
      return
    }

    try {
      setError('')
      const dataUrl = await compressImageToDataUrl(file)
      onChange(dataUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar la imagen.')
    }
  }

  return (
    <div className="rounded-[var(--radius-md)] border border-edge bg-surface-subtle/40 p-3.5">
      <div className="flex flex-wrap items-center gap-4">
        <PersonAvatar
          src={value}
          name={name}
          variant="carnet"
          size="md"
        />

        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-sm font-semibold text-ink">{label}</p>
            <p className="text-xs text-ink">{helperText}</p>
          </div>

          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Camera size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{value ? 'Cambiar foto' : 'Subir foto'}</span>
            </Button>

            {value && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setError('')
                  onChange('')
                }}
              >
                <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Quitar</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      <FieldError message={error} className="mt-2" />
    </div>
  )
}
