export interface WorkshopMediaItem {
  id: string;
  type: 'video' | 'image';
  title: string;
  caption: string;
  tag: string;
  /** Ruta local en /public/media/... (ej. /media/bordado-maquina.mp4 o /media/polo-terminado.jpg) */
  src: string;
  /** Imagen de portada opcional para videos */
  poster?: string;
}

/**
 * Galería de evidencia real de taller y producción.
 * Reemplaza `src` con tus fotos (.jpg/.webp) y clips cortos (.mp4/.webm) reales en `public/media/`.
 */
export const WORKSHOP_MEDIA: WorkshopMediaItem[] = [
  {
    id: 'clip-maquinas-multicabezal',
    type: 'video',
    title: 'Línea de Bordado Multicabezal en Operación',
    caption: 'Producción simultánea de 12 cabezales para lote corporativo de polos piqué.',
    tag: 'Clip de Planta (12 seg)',
    src: '', // Colocar ej: /media/clip-bordado-multicabezal.mp4
    poster: '/images/products/bordado-industrial-1.svg',
  },
  {
    id: 'foto-detalle-puntada',
    type: 'image',
    title: 'Acabado de Alta Densidad en Pecho Izquierdo',
    caption: 'Control de tensión e hilos trilobal sin fruncido sobre tela piqué 20/1.',
    tag: 'Foto Real de Acabado',
    src: '/images/products/polo-pique-2.svg', // Reemplazar con foto real ej: /media/foto-detalle-bordado.jpg
  },
  {
    id: 'clip-control-calidad',
    type: 'video',
    title: 'Deshilachado, Vaporizado y Empaque por Tallas',
    caption: 'Revisión pieza por pieza antes del despacho a cliente corporativo.',
    tag: 'Clip de Calidad (15 seg)',
    src: '', // Colocar ej: /media/clip-control-calidad.mp4
    poster: '/images/products/polo-pique-1.svg',
  },
  {
    id: 'foto-lote-empaque',
    type: 'image',
    title: 'Despacho de Lote Industrial (1,200 Chalecos)',
    caption: 'Entrega organizada por sedes y tallas con guía de remisión.',
    tag: 'Foto de Entrega',
    src: '/images/products/chaleco-1.svg', // Reemplazar con foto real ej: /media/foto-despacho-lote.jpg
  },
];
