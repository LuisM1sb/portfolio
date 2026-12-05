export const portraits = [
  {
    file: 'retrato-3',
    width: 1200,
    height: 1800,
    alt: 'Mujer con gafas de sol y abanico sobre un fondo rojo',
  },
  {
    file: 'retrato-2',
    width: 1200,
    height: 1800,
    alt: 'Hombre con gafas oscuras entre luces violetas y rojas',
  },
  {
    file: 'retrato-1',
    width: 1200,
    height: 1707,
    alt: 'Hombre con una cámara y flash sobre un fondo rojo oscuro',
  },
  {
    file: 'retrato-4',
    width: 1200,
    height: 1800,
    alt: 'Hombre con polerón verde y gafas de sol sentado sobre un fondo claro',
  },
  {
    file: 'retrato-5',
    width: 1200,
    height: 1800,
    alt: 'Retrato en blanco y negro de una mujer con gafas apoyada en el respaldo de una silla',
  },
  {
    file: 'retrato-6',
    width: 1200,
    height: 1800,
    alt: 'Joven sonriente junto a una escalera verde sobre fondo claro',
  },
]

export const corporate = []
export const contactEmail = ''

export function photoUrl(photo, width = 1200) {
  return `${import.meta.env.BASE_URL}fotos/${photo.file}-${width}.jpg`
}
