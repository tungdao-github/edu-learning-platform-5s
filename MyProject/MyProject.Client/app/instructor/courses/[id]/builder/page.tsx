import { allCourses } from "@/lib/lms-data"
import BuilderClient from "./builder-client"

export function generateStaticParams() {
  return allCourses.map((_, i) => ({ id: String(i + 1) }))
}

export default function BuilderPage() {
  return <BuilderClient />
}
