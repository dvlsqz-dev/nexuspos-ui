// Intl.NumberFormat es una API nativa del navegador para formateo de moneda/números
// según configuración regional — no reinventamos el formateo a mano con .toFixed(2)
const formatter = new Intl.NumberFormat('es-GT', {
  style: 'currency',
  currency: 'GTQ',
})

export function formatCurrency(amount: number): string {
  return formatter.format(amount)
}