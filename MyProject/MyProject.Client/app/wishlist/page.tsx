"use client"

import { useState, useEffect } from "react"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import CourseCard from "@/components/lms/course-card"
import { getCourses, getWishlist, removeFromWishlist } from "@/lib/data-source"
import type { CourseViewModel } from "@/lib/data-source"

export default function WishlistPage() {
  const [wishlistCourses, setWishlistCourses] = useState<CourseViewModel[]>([])
  const [ids, setIds] = useState<number[]>([])

  const load = () => {
    Promise.all([getCourses(), getWishlist()]).then(([coursesRes, wishlistRes]) => {
      if (coursesRes.succeeded && coursesRes.response && wishlistRes.succeeded && wishlistRes.response) {
        setIds(wishlistRes.response)
        setWishlistCourses(coursesRes.response.filter(c => c.id != null && wishlistRes.response!.includes(c.id)))
      }
    })
  }

  useEffect(() => { load() }, [])

  const handleRemove = async (courseId: number) => {
    const r = await removeFromWishlist(courseId)
    if (r.succeeded) {
      setWishlistCourses(prev => prev.filter(c => c.id !== courseId))
    }
  }

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Yeu thich</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Khoa hoc da luu</h1>
          <p className="mt-3 text-[#57657a]">Cac khoa hoc ban da yeu thich de xem sau.</p>
        </div>
        {wishlistCourses.length === 0 ? (
          <div className="rounded-lg border border-[#d6dce6] bg-white py-20 text-center text-[#57657a]">Chua co khoa hoc yeu thich</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {wishlistCourses.map((course) => (
              <div key={course.slug} className="relative">
                <button onClick={() => handleRemove(course.id!)} className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow hover:bg-[#ffdad6]">
                  <Heart className="h-4 w-4 fill-[#ba1a1a] text-[#ba1a1a]" />
                </button>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        )}
      </section>
    </LmsShell>
  )
}
