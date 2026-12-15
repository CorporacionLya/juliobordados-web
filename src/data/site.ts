export const SITE = {
  name: 'JulioBordados',
  legalName: 'Aroni Navarro Julio Alfonso',
  ruc: '10418428100',
  tagline: 'Textiles Corporativos, Merchandising y Bordado Industrial a Gran Escala',
  description:
    'Fabricación y acabado de productos textiles, ropa corporativa, merchandising empresarial y servicio de bordado computarizado de alta capacidad desde 2017. Emitimos factura y boleta electrónica.',
  url: 'https://juliobordados-web.lesterzegarra25.workers.dev',
  whatsappNumber: '51949080670',
  whatsappDisplay: '+51 949 080 670',
  email: 'jaan_n_82@hotmail.com',
  phone: '+51 949 080 670',
  address: 'Av. Abancay 149, Int. 306, Urb. Barrios Altos, Lima, Perú',
  scheduleUrl: 'https://wa.me/51949080670?text=Hola%20JulioBordados%2C%20deseo%20agendar%20una%20cita%20o%20visita%20comercial.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Av.%20Abancay%20149,%20Lima,%20Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hours: 'Lunes a Viernes: 9:00 a.m. - 6:00 p.m. | Sábados: 9:00 a.m. - 1:00 p.m.',
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA',
};

export const TRUST_PILLARS = [
  {
    title: 'Taller Propio de Bordado Industrial',
    description:
      'Contamos con máquinas bordadoras multicabezal de alta velocidad. Al no tercerizar el bordado, controlamos cada puntada, densidad de hilo y acabado en pedidos de cientos o miles de prendas.',
    badge: 'Capacidad +5,000 prendas/mes',
  },
  {
    title: 'Muestra Física Pre-Producción',
    description:
      'Antes de producir el lote completo, validamos contigo el ponchado digital y una muestra bordada o estampada para asegurar fidelidad exacta a tu manual de marca.',
    badge: 'Control de Calidad',
  },
  {
    title: 'Telas e Insumos Certificados',
    description:
      'Trabajamos con algodón Pima, piqué lacoste, drill tecnología, taslan impermeable e hilos de poliéster trilobal resistentes al lavado industrial.',
    badge: 'Alta Durabilidad',
  },
  {
    title: 'Entregas Puntuales a Nivel Nacional',
    description:
      'Planificación por hitos con fechas comprometidas para eventos corporativos, campañas internas, ferias y dotación de uniformes.',
    badge: 'Envíos a todo el país',
  },
];

export const CLIENT_LOGOS = [
  { name: 'Constructora Andina', sector: 'Construcción' },
  { name: 'Logística del Pacífico', sector: 'Transporte' },
  { name: 'Clínica San Marcos', sector: 'Salud' },
  { name: 'Agroindustria Sur', sector: 'Agroexportación' },
  { name: 'Minera Horizonte', sector: 'Minería' },
  { name: 'TechCorp Perú', sector: 'Tecnología' },
];

export const RECENT_PROJECTS = [
  {
    title: '2,500 Polos Piqué con Bordado de Alta Densidad',
    client: 'Empresa de Logística Nacional',
    detail: 'Ponchado optimizado en 8 colores, refuerzo en cuello y entrega escalonada en 12 días.',
    category: 'Uniformes Corporativos',
  },
  {
    title: '1,200 Chalecos Drill + Casacas Térmicas',
    client: 'Operadora Minera e Industrial',
    detail: 'Cintas reflectivas certificadas y bordado frontal + espalda de alta resistencia.',
    category: 'Seguridad Industrial',
  },
  {
    title: '800 Kits Welcome Pack Corporativos',
    client: 'Firma de Tecnología y Finanzas',
    detail: 'Mochila porta laptop bordada, tomatodo térmico grabado láser y libreta ecológica.',
    category: 'Merchandising B2B',
  },
];

export const FAQS = [
  {
    q: '¿Cuál es el pedido mínimo para productos y para servicio de bordado?',
    a: 'Para ropa corporativa y merchandising personalizado trabajamos desde 25 unidades por modelo. Para servicio de bordado industrial a terceros (maquila de bordado), atendemos lotes desde 50 hasta más de 10,000 piezas con tarifas escalonadas por volumen.',
  },
  {
    q: '¿Ofrecen solo el servicio de bordado si yo ya tengo las prendas?',
    a: 'Sí. Nuestro taller de bordado computarizado atiende tanto pedidos integrales (prenda + bordado) como servicio de bordado por volumen sobre tus propias prendas, cortes textiles, gorras o mochilas.',
  },
  {
    q: '¿Cómo garantizan la calidad del bordado en grandes cantidades?',
    a: 'Realizamos el ponchado (digitalización) internamente, ejecutamos una muestra física de aprobación antes de pasar a línea y calibramos tensión, entretela e hilos de alta tenacidad en máquinas multicabezal supervisadas.',
  },
  {
    q: '¿Cuáles son los tiempos de entrega estimados?',
    a: 'El servicio de bordado sobre prenda provista suele tomar entre 3 y 7 días hábiles según cantidad. Pedidos completos de confección y merchandising toman entre 10 y 18 días hábiles tras aprobar la muestra.',
  },
  {
    q: '¿Emiten factura y hacen envíos a provincia?',
    a: 'Sí, emitimos factura electrónica (precios más IGV) y despachamos a Lima Metropolitana y todas las provincias mediante agencia de carga de tu preferencia.',
  },
];
