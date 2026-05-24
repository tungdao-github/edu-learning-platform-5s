"use client"

import LmsShell from "@/components/lms/lms-shell"

interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

interface InvoiceData {
  id: string
  date: string
  dueDate: string
  status: string
  customerName: string
  customerEmail: string
  customerAddress: string
  items: InvoiceItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  paymentMethod: string
  transactionId: string
  paymentStatus: string
}

const invoices: Record<string, InvoiceData> = {
  "INV-001": {
    id: "INV-001",
    date: "15/05/2026",
    dueDate: "15/06/2026",
    status: "Paid",
    customerName: "Nguyen Van A",
    customerEmail: "nguyenvana@example.com",
    customerAddress: "123 Le Loi Street, District 1, Ho Chi Minh City",
    items: [
      { description: "Lap trinh Web tu Zero den Hero", quantity: 1, unitPrice: 299000, total: 299000 },
      { description: "AI cho hoc tap va cong viec", quantity: 1, unitPrice: 499000, total: 499000 },
    ],
    subtotal: 798000,
    discount: 50000,
    tax: 79800,
    total: 827800,
    paymentMethod: "MoMo",
    transactionId: "MOMO-2026-05-15-001",
    paymentStatus: "Completed",
  },
  "INV-002": {
    id: "INV-002",
    date: "10/05/2026",
    dueDate: "10/06/2026",
    status: "Paid",
    customerName: "Tran Thi B",
    customerEmail: "tranthib@example.com",
    customerAddress: "456 Nguyen Hue Blvd, Binh Thanh District, Ho Chi Minh City",
    items: [
      { description: "Data Science voi Python", quantity: 1, unitPrice: 1199000, total: 1199000 },
    ],
    subtotal: 1199000,
    discount: 0,
    tax: 119900,
    total: 1318900,
    paymentMethod: "VNPay",
    transactionId: "VNP-2026-05-10-042",
    paymentStatus: "Completed",
  },
  "INV-003": {
    id: "INV-003",
    date: "05/05/2026",
    dueDate: "05/06/2026",
    status: "Pending",
    customerName: "Le Van C",
    customerEmail: "levanc@example.com",
    customerAddress: "789 Vo Van Tan Street, District 3, Ho Chi Minh City",
    items: [
      { description: "React Native Mobile App", quantity: 1, unitPrice: 1299000, total: 1299000 },
      { description: "Digital Marketing thuc chien", quantity: 1, unitPrice: 799000, total: 799000 },
      { description: "UI/UX Design Masterclass", quantity: 1, unitPrice: 599000, total: 599000 },
    ],
    subtotal: 2697000,
    discount: 200000,
    tax: 269700,
    total: 2766700,
    paymentMethod: "Bank Transfer",
    transactionId: "BANK-2026-05-05-128",
    paymentStatus: "Pending",
  },
}

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-800",
  Pending: "bg-orange-100 text-orange-800",
  Overdue: "bg-red-100 text-red-800",
  Completed: "bg-green-100 text-green-800",
}

function formatVnd(amount: number) {
  return amount.toLocaleString("vi-VN") + " VND"
}

export default function InvoiceClient({ id }: { id: string }) {
  const invoice = invoices[id]

  const handlePrint = () => window.print()
  const handleDownloadPdf = () => {
    const toast = document.getElementById('invoice-toast')
    if (toast) { toast.textContent = 'Dang tai PDF...'; toast.className = 'mb-4 rounded-lg bg-[#86f2e4] px-4 py-3 text-sm font-semibold text-[#006a61]' }
    setTimeout(() => {
      window.print()
      if (toast) { toast.textContent = 'Da tai xuong!'; setTimeout(() => { toast.textContent = ''; toast.className = '' }, 3000) }
    }, 500)
  }

  if (!invoice) {
    return (
      <LmsShell>
        <div className="mx-auto max-w-4xl py-8 text-center">
          <h1 className="text-2xl font-bold text-[#0b1c30]">Invoice Not Found</h1>
          <p className="mt-2 text-sm text-[#434655]">The invoice with ID {id} does not exist.</p>
        </div>
      </LmsShell>
    )
  }

  return (
    <LmsShell>
      <div className="mx-auto max-w-4xl py-8">
        <div id="invoice-toast" />
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0b1c30]">Invoice</h1>
            <p className="text-sm text-[#434655]">Details for {invoice.id}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="flex items-center gap-1 rounded border border-[#c3c6d7] bg-white px-4 py-2 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">
              <span className="material-symbols-outlined text-[18px]">print</span> Print
            </button>
            <button onClick={handleDownloadPdf} className="flex items-center gap-1 rounded bg-[#004ac6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003ea8]">
              <span className="material-symbols-outlined text-[18px]">download</span> Download PDF
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#c3c6d7] bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-start justify-between border-b border-[#eef0f5] pb-6">
            <div>
              <div className="flex items-center gap-2 text-[#004ac6]">
                <span className="material-symbols-outlined text-3xl">school</span>
                <span className="text-xl font-bold">DaiViet Learn</span>
              </div>
              <p className="mt-2 text-xs text-[#434655]">123 Nguyen Hue Street, District 1, HCMC</p>
              <p className="text-xs text-[#434655]">info@daivietlearn.com | +84 28 3825 6789</p>
            </div>
            <div className="text-right">
              <h2 className="text-lg font-bold text-[#0b1c30]">{invoice.id}</h2>
              <p className="text-xs text-[#434655]">Date: {invoice.date}</p>
              <p className="text-xs text-[#434655]">Due Date: {invoice.dueDate}</p>
              <span className={`mt-2 inline-block rounded-full px-3 py-0.5 text-[11px] font-medium ${statusColors[invoice.status]}`}>{invoice.status}</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[#434655]">Bill To</h3>
            <p className="text-sm font-semibold text-[#0b1c30]">{invoice.customerName}</p>
            <p className="text-xs text-[#434655]">{invoice.customerEmail}</p>
            <p className="text-xs text-[#434655]">{invoice.customerAddress}</p>
          </div>

          <div className="mb-8 overflow-hidden rounded-lg border border-[#c3c6d7]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#c3c6d7] bg-[#f8f9ff]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-[#0b1c30]">Description</th>
                  <th className="px-4 py-3 text-right font-semibold text-[#0b1c30]">Qty</th>
                  <th className="px-4 py-3 text-right font-semibold text-[#0b1c30]">Unit Price</th>
                  <th className="px-4 py-3 text-right font-semibold text-[#0b1c30]">Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, i) => (
                  <tr key={i} className="border-b border-[#eef0f5] last:border-0 hover:bg-[#f8f9ff]/50">
                    <td className="px-4 py-3 text-[#0b1c30]">{item.description}</td>
                    <td className="px-4 py-3 text-right text-[#434655]">{item.quantity}</td>
                    <td className="px-4 py-3 text-right text-[#434655]">{formatVnd(item.unitPrice)}</td>
                    <td className="px-4 py-3 text-right font-medium text-[#0b1c30]">{formatVnd(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mb-8 ml-auto w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between text-[#434655]"><span>Subtotal</span><span>{formatVnd(invoice.subtotal)}</span></div>
            {invoice.discount > 0 && <div className="flex justify-between text-[#ba1a1a]"><span>Discount</span><span>-{formatVnd(invoice.discount)}</span></div>}
            <div className="flex justify-between text-[#434655]"><span>Tax (10%)</span><span>{formatVnd(invoice.tax)}</span></div>
            <div className="flex justify-between border-t border-[#c3c6d7] pt-2 text-base font-bold text-[#0b1c30]"><span>Total</span><span>{formatVnd(invoice.total)}</span></div>
          </div>

          <div className="rounded-lg border border-[#c3c6d7] bg-[#f8f9ff] p-4">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[#434655]">Payment Information</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div><span className="text-xs text-[#434655]">Method</span><p className="font-semibold text-[#0b1c30]">{invoice.paymentMethod}</p></div>
              <div><span className="text-xs text-[#434655]">Transaction ID</span><p className="font-semibold text-[#0b1c30]">{invoice.transactionId}</p></div>
              <div>
                <span className="text-xs text-[#434655]">Status</span>
                <p><span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusColors[invoice.paymentStatus]}`}>{invoice.paymentStatus}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LmsShell>
  )
}
