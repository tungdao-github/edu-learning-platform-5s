import { courses } from "@/lib/lms-data"
import ReviewClient from "./review-client"

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }))
}

export default function ReviewPage() {
  return <ReviewClient />
}
