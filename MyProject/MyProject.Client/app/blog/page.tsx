import Link from "next/link"
import { CalendarDays, Clock, UserRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"
import { getBlogPostList } from "@/lib/data-source"

const fallbackPosts = [
  { slug: 'cach-hoc-lap-trinh-hieu-qua', title: 'Cach hoc lap trinh hieu qua cho nguoi moi bat dau', excerpt: 'Kham pha phuong phap hoc lap trinh khoa hoc.', author: 'Dao Tung', date: '20/05/2026', readTime: '5 phut', category: 'Lap trinh' },
  { slug: 'ai-cho-nguoi-moi', title: 'AI cho nguoi moi: Bat dau voi GPT va Gemini', excerpt: 'Huong dan co ban de ban co the ung dung AI.', author: 'Minh Anh', date: '15/05/2026', readTime: '7 phut', category: 'AI & Data' },
  { slug: 'chon-khoa-hoc-online-phu-hop', title: 'Cach chon khoa hoc online phu hop voi muc tieu', excerpt: 'Tieu chi chon khoa hoc giup ban tiet kiem thoi gian.', author: 'Hoang Linh', date: '10/05/2026', readTime: '4 phut', category: 'Chia se' },
]

export default async function BlogPage() {
  const r = await getBlogPostList()
  const posts = r.response?.length ? r.response.map((p: any) => ({
    slug: p.slug || p.title?.toLowerCase().replace(/\s+/g, '-'),
    title: p.title,
    excerpt: p.excerpt || '',
    author: p.author || 'Admin',
    date: p.createdDate || '',
    readTime: p.readTime || '5 phut',
    category: p.category || 'Blog',
  })) : fallbackPosts

  return (
    <LmsShell>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wide text-[#004ac6]">Blog</p>
          <h1 className="mt-2 text-4xl font-bold text-[#0b1c30]">Kien thuc & Chia se</h1>
          <p className="mt-3 max-w-2xl text-[#57657a]">Nhung bai viet moi nhat ve hoc tap, cong nghe va phat trien ban than.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post: any) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-lg border border-[#d6dce6] bg-white transition-shadow hover:shadow-md">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-[#d3e4fe] to-[#e6e8ea]" />
              <div className="p-5">
                <div className="mb-3 inline-flex rounded bg-[#dbe1ff] px-2 py-0.5 text-xs font-bold text-[#003ea8]">{post.category}</div>
                <h2 className="text-lg font-bold text-[#0b1c30] group-hover:text-[#004ac6]">{post.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#57657a]">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#737686]">
                  <span className="flex items-center gap-1"><UserRound className="h-3 w-3" />{post.author}</span>
                  <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />{post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </LmsShell>
  )
}
