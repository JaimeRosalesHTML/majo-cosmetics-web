export const formatPrice = (value: number) =>
  new Intl.NumberFormat('es-BO', { 
    style: 'currency', 
    currency: 'BOB', 
    maximumFractionDigits: 2 
  }).format(value);

