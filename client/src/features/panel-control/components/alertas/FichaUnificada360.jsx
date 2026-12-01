import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '../../../../components/ui/Button'

function FichaParticipanteBody({ ficha }) {
  const indiceTexto =
    ficha.indiceAcademico !== null
      ? `${ficha.indiceAcademico.toFixed(2).replace('.', ',')} / 20`
      : 'Sin registro'

  return (
    <div className="divide-y divide-edge">
      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 px-6 py-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Programa
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {ficha.programa}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Cohorte
          </dt>
          <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-ink">
            {ficha.cohorte}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Índice Académico
          </dt>
          <dd className="mt-1 font-sans text-sm font-semibold tabular-nums text-ink">
            {indiceTexto}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Estado de Escolaridad
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {ficha.estadoEscolaridad}
          </dd>
        </div>
      </dl>

      <div className="px-6 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Trabajo de Investigación
        </p>

        {!ficha.investigacion ? (
          <p className="mt-2 text-sm text-ink-secondary">
            Sin trabajo registrado.
          </p>
        ) : (
          <div className="mt-2.5 space-y-2.5">
            <p className="text-sm font-semibold leading-snug text-ink">
              {ficha.investigacion.titulo}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink-secondary">
              {ficha.investigacion.codigo && (
                <span className="font-mono tabular-nums">
                  {ficha.investigacion.codigo}
                </span>
              )}
              <span>Estado: {ficha.investigacion.estado}</span>
            </div>

            <div className="text-sm text-ink-secondary">
              <span>Tutor: </span>
              <span className="font-semibold text-ink">
                {ficha.investigacion.tutorNombre}
              </span>
            </div>

            <div className="text-sm text-ink-secondary">
              <span>Jurado: </span>
              {ficha.investigacion.jurado.principales.length === 0 ? (
                <span className="font-medium text-ink">Por designar</span>
              ) : (
                <ul className="mt-1.5 space-y-1 border-l border-edge pl-3">
                  {ficha.investigacion.jurado.principales.map((m, index) => (
                    <li
                      key={`${m.nombre}-${index}`}
                      className="text-sm text-ink"
                    >
                      {m.nombre}{' '}
                      <span className="text-xs font-medium text-ink-secondary">
                        ({m.procedencia}
                        {m.inhibido ? ' · Inhibido' : ''})
                      </span>
                    </li>
                  ))}
                  {ficha.investigacion.jurado.suplentes.map((m, index) => (
                    <li
                      key={`sup-${m.nombre}-${index}`}
                      className="text-sm text-ink-secondary"
                    >
                      {m.nombre}{' '}
                      <span className="text-xs font-medium text-ink-secondary">
                        (Suplente · {m.procedencia}
                        {m.inhibido ? ' · Inhibido' : ''})
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Alertas Activas
          </p>
          <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
            {ficha.alertas.length}
          </span>
        </div>

        {ficha.alertas.length === 0 ? (
          <p className="mt-2 text-sm text-ink-secondary">
            Sin alertas activas.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-edge border-t border-edge">
            {ficha.alertas.map((alerta) => (
              <li key={alerta.id} className="py-2.5">
                <p className="text-sm font-semibold text-ink">
                  {alerta.titulo}
                </p>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  {alerta.detalle}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function FichaDocenteBody({ ficha }) {
  return (
    <div className="divide-y divide-edge">
      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 px-6 py-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Grado Académico
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {ficha.gradoAcademico}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Vinculación
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {ficha.vinculacion}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Roles Habilitados
          </dt>
          <dd className="mt-1 text-sm text-ink">
            {ficha.roles.length > 0 ? ficha.roles.join(', ') : 'Sin roles'}
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Disponibilidad
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {ficha.disponible ? 'Disponible' : 'No disponible'}
          </dd>
        </div>
      </dl>

      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Tutorías Activas
          </p>
          <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
            {ficha.tutoriasActivasTotal}
          </span>
        </div>

        {ficha.tutorias.length === 0 ? (
          <p className="mt-2 text-sm text-ink-secondary">
            Sin tutorías registradas.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-edge border-t border-edge">
            {ficha.tutorias.map((item) => (
              <li key={item.codigo} className="py-2.5">
                <p className="text-sm font-medium text-ink">{item.titulo}</p>
                <p className="mt-0.5 text-xs font-medium text-ink-secondary">
                  <span className="font-mono tabular-nums">{item.codigo}</span>{' '}
                  · {item.participanteNombre} · {item.estado}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Participaciones como Jurado
          </p>
          <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
            {ficha.jurados.length}
          </span>
        </div>

        {ficha.jurados.length === 0 ? (
          <p className="mt-2 text-sm text-ink-secondary">Sin designaciones.</p>
        ) : (
          <ul className="mt-2 divide-y divide-edge border-t border-edge">
            {ficha.jurados.map((item) => (
              <li key={`${item.codigo}-${item.rolJurado}`} className="py-2.5">
                <p className="text-sm font-medium text-ink">{item.titulo}</p>
                <p className="mt-0.5 text-xs font-medium text-ink-secondary">
                  <span className="font-mono tabular-nums">{item.codigo}</span>{' '}
                  · {item.rolJurado} · {item.participanteNombre} · {item.estado}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export function FichaUnificada360({ ficha }) {
  const navigate = useNavigate()

  return (
    <div className="panel-enter border-t border-edge transition-all duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-surface-subtle/60 px-6 py-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            {ficha.tipoLabel}
          </span>
          <h3 className="mt-0.5 font-serif text-lg font-semibold tracking-tight text-ink">
            {ficha.nombreCompleto}
          </h3>
          <p className="mt-0.5 font-mono text-xs font-medium tabular-nums text-ink-secondary">
            {ficha.cedula}
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate(ficha.rutaDestino)}
        >
          <span>Ir al módulo</span>
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </div>

      {ficha.tipo === 'participante' ? (
        <FichaParticipanteBody ficha={ficha} />
      ) : (
        <FichaDocenteBody ficha={ficha} />
      )}
    </div>
  )
}
