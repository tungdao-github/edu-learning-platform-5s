import TrackingClient from './tracking-client'

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }]
}

export default function Page({ params }: { params: { id: string } }) {
  return <TrackingClient id={params.id} />
}
