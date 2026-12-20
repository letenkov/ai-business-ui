const entries = ['Север','Парус','Вектор']
export function search(value: string) {
  return entries.filter(item => item.toLowerCase().includes(value.trim().toLowerCase()))
}
