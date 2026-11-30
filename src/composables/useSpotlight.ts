// Luz que sigue al ratón: escribe en cada tarjeta la posición del ratón relativa a ella
// (variables CSS --x / --y), y el CSS de BentoCard pinta la luz en ese punto.
// Se escucha en la rejilla, no en cada tarjeta: así las vecinas también reciben luz en el borde.
//
// Uso: const { onPointerMove, onPointerLeave } = useSpotlight()
//      <div @pointermove="onPointerMove" @pointerleave="onPointerLeave">…tarjetas…</div>

// Fuera de la vista: la luz desaparece (mismo valor inicial que en el CSS de BentoCard)
const OFF = '-500px'

type Position = { x: string; y: string }

// Escribe --x / --y en cada tarjeta (los hijos directos de la rejilla)
function setLight(grid: HTMLElement, getPosition: (card: HTMLElement) => Position) {
  for (const card of grid.children) {
    if (!(card instanceof HTMLElement)) continue
    const { x, y } = getPosition(card)
    card.style.setProperty('--x', x)
    card.style.setProperty('--y', y)
  }
}

export function useSpotlight() {
  // Lo último que se recibió y el fotograma pedido: como mucho un cálculo por fotograma
  let pending: { grid: HTMLElement; clientX: number; clientY: number } | null = null
  let frame: number | null = null

  function update() {
    frame = null
    if (!pending) return
    const { grid, clientX, clientY } = pending
    setLight(grid, (card) => {
      const rect = card.getBoundingClientRect()
      return { x: `${clientX - rect.left}px`, y: `${clientY - rect.top}px` }
    })
  }

  function onPointerMove(event: PointerEvent) {
    // En táctil no hay ratón que seguir; y si el usuario pide menos movimiento, sin luz
    if (event.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // currentTarget es el elemento con el @pointermove (la rejilla)
    const grid = event.currentTarget as HTMLElement
    pending = { grid, clientX: event.clientX, clientY: event.clientY }
    frame ??= requestAnimationFrame(update)
  }

  function onPointerLeave(event: PointerEvent) {
    // Si quedaba un cálculo pendiente, se cancela: si no, volvería a encender la luz tras salir
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    pending = null
    setLight(event.currentTarget as HTMLElement, () => ({ x: OFF, y: OFF }))
  }

  return { onPointerMove, onPointerLeave }
}
