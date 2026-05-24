import { courses } from "@/lib/lms-data"
import EnrollClient from "./enroll-client"

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }))
}

export default function EnrollPage() {
  return <EnrollClient />
}
