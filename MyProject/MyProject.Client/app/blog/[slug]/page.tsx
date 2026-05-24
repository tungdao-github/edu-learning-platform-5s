import Link from "next/link"
import { ArrowLeft, CalendarDays, Clock, UserRound } from "lucide-react"
import LmsShell from "@/components/lms/lms-shell"

const posts = [
  {
    slug: "cach-hoc-lap-trinh-hieu-qua",
    title: "Cach hoc lap trinh hieu qua cho nguoi moi bat dau",
    excerpt: "Kham pha phuong phap hoc lap trinh khoa hoc.",
    content: "Hoc lap trinh khong phai la dieu qua kho neu ban co phuong phap dung. Trong bai viet nay, chung toi se chia se nhung kinh nghiem thuc te de ban co the bat dau mot cach hieu qua.\n\n## 1. Xac dinh muc tieu\n\nTruoc khi bat dau, ban can biet minh muon lam gi voi lap trinh. Ban muon xay dung website? Phan tich du lieu? Hay tao game? Moi huong di se co loi trinh khac nhau.\n\n## 2. Chon ngon ngu phu hop\n\n- **Web**: HTML, CSS, JavaScript, React\n- **Data**: Python, SQL\n- **Mobile**: Swift, Kotlin\n\n## 3. Hoc qua du an thuc te\n\nLy thuyet quan trong nhung thuc hanh moi giup ban tien bo. Hay bat dau voi nhung du an nho nhu trang ca nhan, todo app, hay blog.\n\n## 4. Tai nguyen hoc tap\n\n- DaiViet Learn la nen tang ly tuong de bat dau\n- Tham gia cong dong lap trinh de hoc hoi\n- Doc sach va xem video huong dan\n\nHoc lap trinh la mot hanh trinh, hay kien nhan va thuc hanh moi ngay!",
    author: "Dao Tung",
    date: "20/05/2026",
    readTime: "5 phut",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    category: "Lap trinh",
  },
  {
    slug: "ai-cho-nguoi-moi",
    title: "AI cho nguoi moi: Bat dau voi GPT va Gemini",
    content: "Tri tue nhan tao (AI) dang thay doi the gioi va viec tiep can AI chua bao gio de dang hon.\n\n## GPT la gi?\n\nGPT (Generative Pre-trained Transformer) la mo hinh AI do OpenAI phat trien, co kha nang sinh van ban giong nguoi that. GPT co the giup ban viet bai, tra loi cau hoi, code va nhieu hon the.\n\n## Gemini la gi?\n\nGemini la mo hinh AI cua Google, duoc tich hop he sinh thai Google. Gemini manh ve da phuong thuc (multimodal) co the xu ly van ban, hinh anh va am thanh.\n\n## Ung dung AI vao cong viec\n\n1. **Viet noi dung**: Nho AI viet email, bao cao, bai blog\n2. **Hoc tap**: Dung AI giai thich khai niem phuc tap\n3. **Code**: AI ho tro viet code va debug\n4. **Tu dong hoa**: Tao workflow voi API AI\n\nAI la cong cu, khong phai la phe thuat. Hay hoc cach su dung no de tang nang suat!",
    author: "Minh Anh",
    date: "15/05/2026",
    readTime: "7 phut",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    category: "AI & Data",
  },
  {
    slug: "chon-khoa-hoc-online-phu-hop",
    title: "Cach chon khoa hoc online phu hop voi muc tieu cua ban",
    content: "Voi hang ngan khoa hoc online, viec chon dung khoa hoc phu hop co the la thach thuc.\n\n## Xac dinh muc tieu\n\nBan muon dat duoc gi sau khoa hoc? Co the la:\n- Chuyen doi nghe nghiep\n- Nang cao ky nang hien tai\n- Hoc de giai tri\n\n## Danh gia chat luong khoa hoc\n\n- **Giang vien**: Kiem tra so nam kinh nghiem va danh gia\n- **Noi dung**: Xem chuong trinh hoc co cap nhat hay khong\n- **Hoc vien**: So luong hoc vien va danh gia tu nguoi da hoc\n\n## Kiem tra truoc khi mua\n\n- Xem video preview\n- Doc mo ta va muc tieu khoa hoc\n- Kiem tra chinh sach hoan tien\n\nChon dung khoa hoc se giup ban tiet kiem thoi gian va tien bac!",
    author: "Hoang Linh",
    date: "10/05/2026",
    readTime: "4 phut",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    category: "Chia se",
  },
]

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <LmsShell><div className="p-10 text-center text-[#57657a]">Khong tim thay bai viet</div></LmsShell>

  return (
    <LmsShell>
      <article className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        <Link href="/blog" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-[#004ac6] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Quay lai Blog
        </Link>
        <div className="mb-6 h-64 overflow-hidden rounded-lg md:h-80">
          <img className="h-full w-full object-cover" src={post.image} alt={post.title} />
        </div>
        <div className="mb-3 inline-flex rounded bg-[#dbe1ff] px-2 py-0.5 text-xs font-bold text-[#003ea8]">{post.category}</div>
        <h1 className="text-3xl font-bold text-[#0b1c30] md:text-4xl">{post.title}</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-[#737686]">
          <span className="flex items-center gap-1"><UserRound className="h-4 w-4" />{post.author}</span>
          <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4" />{post.date}</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{post.readTime}</span>
        </div>
        <div className="mt-8 whitespace-pre-line leading-8 text-[#434655]">
          {post.content}
        </div>
      </article>
    </LmsShell>
  )
}
