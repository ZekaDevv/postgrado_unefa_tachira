import { useState } from 'react'
import { FileDown, Plus } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { ExportarAdministracionModal } from '../components/shared/ExportarAdministracionModal'
import { SectionTabs } from '../components/shared/SectionTabs'
import { MatrizPermisosTable } from '../components/usuarios/MatrizPermisosTable'
import { UsuarioDetalleModal } from '../components/usuarios/UsuarioDetalleModal'
import { UsuarioFormModal } from '../components/usuarios/UsuarioFormModal'
import { UsuariosFiltersBar } from '../components/usuarios/UsuariosFiltersBar'
import { UsuariosTable } from '../components/usuarios/UsuariosTable'
import { useCatalogosAdmin } from '../hooks/useCatalogosAdmin'
import { useUsuariosAdmin } from '../hooks/useUsuariosAdmin'
import { useUsuariosPermisosView } from '../hooks/useUsuariosPermisosView'
import {
  USUARIOS_EXPORT_COLUMNS,
  extractUsuarioExportValue,
} from '../utils/administracionExportConfigs'

export function UsuariosPermisosPage() {
  const { programas } = useCatalogosAdmin()
  const {
    usuarios,
    matrizPermisos,
    addUsuario,
    updateUsuario,
    toggleUsuarioActivo,
    saveMatrizPermisos,
    resetMatrizPermisos,
  } = useUsuariosAdmin()

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    rolFilter,
    setRolFilter,
    estadoFilter,
    setEstadoFilter,
    filteredUsuarios,
    summary,
    hasActiveFilters,
    resetFilters,
  } = useUsuariosPermisosView(usuarios)

  const [viewingId, setViewingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [isExportOpen, setIsExportOpen] = useState(false)

  const viewingUsuario = viewingId
    ? (usuarios.find((u) => u.id === viewingId) ?? null)
    : null
  const editingUsuario = editingId
    ? (usuarios.find((u) => u.id === editingId) ?? null)
    : null

  const tabs = [
    {
      id: 'usuarios',
      label: 'Usuarios',
      count: usuarios.length,
    },
    {
      id: 'permisos',
      label: 'Roles y Permisos',
      count: summary.rolesConfigurados,
    },
  ]

  const handleOpenEdit = (usuario) => {
    setEditingId(usuario.id)
    setIsFormOpen(true)
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Usuarios y Permisos
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'usuarios' && (
            <>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setIsExportOpen(true)}
                disabled={filteredUsuarios.length === 0}
                className="shrink-0"
              >
                <FileDown size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Exportar Listado</span>
              </Button>

              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setEditingId(null)
                  setIsFormOpen(true)
                }}
                className="shrink-0"
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Nuevo Usuario</span>
              </Button>
            </>
          )}
        </div>
      </div>

      <SectionTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="Secciones de usuarios y permisos"
      />

      {activeTab === 'usuarios' && (
        <div className="space-y-4">
          <UsuariosFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            rolFilter={rolFilter}
            onRolChange={setRolFilter}
            estadoFilter={estadoFilter}
            onEstadoChange={setEstadoFilter}
            filteredCount={filteredUsuarios.length}
            totalCount={usuarios.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
          />

          <UsuariosTable
            items={filteredUsuarios}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onView={setViewingId}
            onEdit={handleOpenEdit}
            onToggleActivo={toggleUsuarioActivo}
          />
        </div>
      )}

      {activeTab === 'permisos' && (
        <MatrizPermisosTable
          matrizPermisos={matrizPermisos}
          onSaveMatriz={saveMatrizPermisos}
          onResetMatriz={resetMatrizPermisos}
        />
      )}

      <UsuarioDetalleModal
        usuario={viewingUsuario}
        onClose={() => setViewingId(null)}
        onEdit={(usr) => {
          setViewingId(null)
          handleOpenEdit(usr)
        }}
      />

      {isFormOpen && (
        <UsuarioFormModal
          key={editingId ?? 'nuevo-usuario'}
          usuario={editingUsuario}
          existingUsuarios={usuarios}
          programas={programas}
          onClose={() => {
            setIsFormOpen(false)
            setEditingId(null)
          }}
          onSave={(payload) => {
            if (editingId) {
              updateUsuario(editingId, payload)
            } else {
              addUsuario(payload)
            }
            setIsFormOpen(false)
            setEditingId(null)
          }}
        />
      )}

      <ExportarAdministracionModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        title="Exportar Directorio de Usuarios"
        columnsConfig={USUARIOS_EXPORT_COLUMNS}
        registros={filteredUsuarios}
        extractValue={extractUsuarioExportValue}
        filePrefix="usuarios-postgrado-unefa"
        sheetName="Usuarios"
        printTitle="Directorio de Usuarios Autorizados"
        printSubtitle="UNEFA Núcleo Táchira · Administración de Seguridad"
      />
    </div>
  )
}
