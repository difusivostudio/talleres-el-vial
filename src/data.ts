export const phone = '641 52 22 10';
const number = '34' + phone.replaceAll(' ', '');
export const call = 'tel:+' + number;
export const appointment = 'https://wa.me/' + number + '?text=' +
  encodeURIComponent('Hola, Talleres El Vial. Me gustaría pedir cita para mi coche. ¿Cuándo tenéis disponibilidad?');
export const maps = 'https://www.google.com/maps?cid=8931923845609980542';
export const instagram = 'https://www.instagram.com/tallereselvial/';

export const services = [
  {
    icon: 'wrench',
    title: 'Mecánica general',
    text: 'Revisiones, cambios de aceite y filtros, diagnóstico de averías y mantenimiento del motor.',
    note: 'Si se ha encendido un testigo en el cuadro, dinos cuál es y desde cuándo lo ves. Así podremos orientar la revisión.',
  },
  {
    icon: 'wheel',
    title: 'Neumáticos',
    text: 'Venta, montaje y revisión de neumáticos. Comprobamos la presión y el desgaste de las ruedas.',
    note: 'Para consultar precio y disponibilidad, envíanos una foto de las medidas que aparecen en el lateral del neumático.',
  },
  {
    icon: 'brake',
    title: 'Frenos y suspensión',
    text: 'Revisión de discos, pastillas y amortiguadores. Sustitución de las piezas desgastadas.',
    note: 'Si el coche vibra al frenar o notas algún ruido al pasar por un bache, cuéntanos cuándo ocurre al pedir cita.',
  },
] as const;
