// Spreadsheet export for the admin dashboard. CSV keeps the bundle small and
// opens natively in Excel, Numbers and Google Sheets.
const escapeCell = (value) => {
  const text = value === null || value === undefined ? '' : String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export const toCsv = (rows, headers) => {
  const keys = headers || Object.keys(rows[0] || {})
  return [keys.join(','), ...rows.map((row) => keys.map((key) => escapeCell(row[key])).join(','))].join('\n')
}

export const downloadCsv = (filename, rows, headers) => {
  const blob = new Blob(['\uFEFF' + toCsv(rows, headers)], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export const ordersToRows = (orders) =>
  orders.map((order) => ({
    'Order Number': order.orderNumber,
    Status: order.status,
    Placed: new Date(order.createdAt).toLocaleString('en-ZA'),
    'Delivery Date': order.delivery?.date,
    'Delivery Slot': order.delivery?.slot,
    Customer: order.customer?.name,
    Phone: order.customer?.phone,
    Email: order.customer?.email,
    Address: order.customer?.address,
    Items: order.items
      ?.map((item) => `${item.quantity}x ${item.name}${item.extras?.length ? ` (+${item.extras.map((extra) => extra.name).join('/')})` : ''}`)
      .join(' | '),
    Subtotal: order.totals?.subtotal,
    Delivery: order.totals?.deliveryFee,
    Total: order.totals?.total,
    Payment: order.payment?.label,
    Instructions: order.customer?.instructions,
  }))
