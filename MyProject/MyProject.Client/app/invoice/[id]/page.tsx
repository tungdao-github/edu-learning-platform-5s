import InvoiceClient from "./invoice-client"

export function generateStaticParams() {
  return [{ id: "INV-001" }, { id: "INV-002" }, { id: "INV-003" }]
}

export default function InvoicePage({ params }: { params: { id: string } }) {
  return <InvoiceClient id={params.id} />
}
