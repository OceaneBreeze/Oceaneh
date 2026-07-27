import { site, orderRules } from '../config/site'
import { formatCurrency, formatDateTime } from '../utils/format'
import { lineItemTotal } from '../utils/cart'

/**
 * Builds a printable HTML receipt and hands it to the browser. Opening it in a
 * new window lets the customer save it as a PDF with the native print dialog —
 * no extra dependency required.
 */
export const receiptHtml = (order) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>Receipt ${order.orderNumber}</title>
<style>
  body { font-family: system-ui, sans-serif; color: #0f172a; margin: 0; padding: 40px; }
  h1 { color: #FF6B00; margin: 0 0 4px; font-size: 24px; }
  .muted { color: #64748b; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin-top: 24px; font-size: 14px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e2e8f0; }
  td.right, th.right { text-align: right; }
  .total { font-size: 18px; font-weight: 800; color: #FF6B00; }
  .box { background: #fff7ed; border-radius: 12px; padding: 16px; margin-top: 24px; font-size: 13px; }
</style></head>
<body>
  <h1>${site.name}</h1>
  <p class="muted">${site.phone} • ${site.email}<br/>Deliveries ${orderRules.deliveryWindow}</p>
  <h2>Receipt ${order.orderNumber}</h2>
  <p class="muted">Placed ${formatDateTime(order.createdAt)} • Status: ${order.status}</p>
  <table>
    <thead><tr><th>Item</th><th class="right">Qty</th><th class="right">Amount</th></tr></thead>
    <tbody>
      ${order.items
        .map(
          (item) => `<tr><td>${item.name}${
            item.extras?.length ? `<br/><span class="muted">+ ${item.extras.map((extra) => extra.name).join(', ')}</span>` : ''
          }</td><td class="right">${item.quantity}</td><td class="right">${formatCurrency(lineItemTotal(item))}</td></tr>`,
        )
        .join('')}
      <tr><td colspan="2">Delivery fee</td><td class="right">${formatCurrency(order.totals.deliveryFee)}</td></tr>
      <tr><td colspan="2"><strong>Total (${order.payment.label})</strong></td><td class="right total">${formatCurrency(order.totals.total)}</td></tr>
    </tbody>
  </table>
  <div class="box">
    <strong>Delivery</strong><br/>
    ${order.delivery.date} • ${order.delivery.slot}<br/>
    ${order.customer.name} — ${order.customer.phone}<br/>
    ${order.customer.address}
    ${order.customer.instructions ? `<br/><em>${order.customer.instructions}</em>` : ''}
  </div>
  <p class="muted" style="margin-top:32px">Thank you for supporting a local South African kitchen.</p>
</body></html>`

export const downloadReceipt = (order) => {
  const win = window.open('', '_blank')
  if (!win) return false
  win.document.write(receiptHtml(order))
  win.document.close()
  win.focus()
  win.print()
  return true
}
