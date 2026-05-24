export type CourseLevel = "Beginner" | "Intermediate" | "Advanced"
export type CourseStatus = "Published" | "Pending Review" | "Draft"

export type Lesson = {
  title: string
  duration: string
  type: "Video" | "Article" | "Quiz" | "Document"
  preview?: boolean
}

export type Course = {
  slug: string
  title: string
  tagline: string
  category: string
  level: CourseLevel
  language: string
  instructor: string
  instructorTitle: string
  rating: number
  reviews: number
  students: number
  price: number
  originalPrice?: number
  duration: string
  image: string
  badge: string
  status: CourseStatus
  progress?: number
  outcomes: string[]
  requirements: string[]
  sections: Array<{
    title: string
    duration: string
    lessons: Lesson[]
  }>
}

export const categories = [
  "Lap trinh",
  "Marketing",
  "Thiet ke",
  "Kinh doanh",
  "Ngon ngu",
  "AI & Data",
]

export const courses: Course[] = [
  {
    slug: "lap-trinh-web-zero-to-hero",
    title: "Lap trinh Web tu Zero den Hero",
    tagline: "Hoc HTML, CSS, JavaScript, React va API qua du an LMS thuc chien.",
    category: "Lap trinh",
    level: "Beginner",
    language: "Tieng Viet",
    instructor: "Dao Tung",
    instructorTitle: "Full-stack mentor",
    rating: 4.8,
    reviews: 1284,
    students: 18420,
    price: 599000,
    originalPrice: 999000,
    duration: "42 gio",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    badge: "Bestseller",
    status: "Published",
    progress: 68,
    outcomes: [
      "Xay dung giao dien responsive voi React va Tailwind CSS",
      "Lam viec voi API, auth, dashboard va thanh toan",
      "Nam luong phat trien full-stack san sang production",
    ],
    requirements: ["May tinh co cai Node.js", "Biet su dung trinh duyet va terminal co ban"],
    sections: [
      {
        title: "Nen tang Web",
        duration: "8 gio",
        lessons: [
          { title: "Cach web app hoat dong", duration: "12 phut", type: "Video", preview: true },
          { title: "HTML/CSS thuc chien", duration: "48 phut", type: "Video", preview: true },
          { title: "Quiz nen tang", duration: "15 phut", type: "Quiz" },
        ],
      },
      {
        title: "React va Next.js",
        duration: "18 gio",
        lessons: [
          { title: "Component va props", duration: "36 phut", type: "Video" },
          { title: "App Router va static export", duration: "44 phut", type: "Video" },
          { title: "Tai lieu kien truc", duration: "20 phut", type: "Document" },
        ],
      },
    ],
  },
  {
    slug: "ai-cho-hoc-tap-va-cong-viec",
    title: "AI cho hoc tap va cong viec",
    tagline: "Ung dung GPT, Gemini va Claude de hoc nhanh, tu dong hoa va tao tro ly ca nhan.",
    category: "AI & Data",
    level: "Intermediate",
    language: "Tieng Viet",
    instructor: "Minh Anh",
    instructorTitle: "AI product strategist",
    rating: 4.9,
    reviews: 742,
    students: 9610,
    price: 799000,
    duration: "26 gio",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    badge: "New",
    status: "Published",
    progress: 22,
    outcomes: [
      "Thiet ke prompt cho hoc tap va nghien cuu",
      "Xay chatbot tu van khoa hoc theo du lieu that",
      "Ap dung AI vao quy trinh giang vien va admin",
    ],
    requirements: ["Co kien thuc tin hoc van phong", "Co tai khoan AI provider tuy chon"],
    sections: [
      {
        title: "AI workflow",
        duration: "10 gio",
        lessons: [
          { title: "Prompt khong phai cau lenh don le", duration: "28 phut", type: "Video", preview: true },
          { title: "Template tu van khoa hoc", duration: "34 phut", type: "Article" },
        ],
      },
    ],
  },
  {
    slug: "digital-marketing-thuc-chien",
    title: "Digital Marketing thuc chien",
    tagline: "SEO, content, ads va funnel ban khoa hoc online voi KPI ro rang.",
    category: "Marketing",
    level: "Beginner",
    language: "Tieng Viet",
    instructor: "Hoang Linh",
    instructorTitle: "Growth lead",
    rating: 4.7,
    reviews: 536,
    students: 7320,
    price: 449000,
    duration: "19 gio",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    badge: "Hot",
    status: "Published",
    outcomes: [
      "Lap ke hoach noi dung va SEO cho website khoa hoc",
      "Doc dashboard doanh thu, conversion va retention",
      "Toi uu landing page va checkout",
    ],
    requirements: ["Khong can kinh nghiem marketing truoc do"],
    sections: [
      {
        title: "Nen tang tang truong",
        duration: "6 gio",
        lessons: [
          { title: "Funnel cho nen tang hoc truc tuyen", duration: "31 phut", type: "Video", preview: true },
          { title: "Bai tap phan tich keyword", duration: "45 phut", type: "Quiz" },
        ],
      },
    ],
  },
]

export const moreCourses: Course[] = [
  {
    slug: "ui-ux-design-can-ban",
    title: "UI/UX Design can ban",
    tagline: "Hoc Figma, user research va thiet ke giao dien chuyen nghiep.",
    category: "Thiet ke",
    level: "Beginner",
    language: "Tieng Viet",
    instructor: "Lan Huong",
    instructorTitle: "UI/UX designer",
    rating: 4.6,
    reviews: 423,
    students: 5610,
    price: 349000,
    originalPrice: 699000,
    duration: "28 gio",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    badge: "Flash Sale",
    status: "Published",
    outcomes: ["Thiet ke giao dien voi Figma", "Lam user research va testing", "Xay dung design system"],
    requirements: ["May tinh co cai Figma (mien phi)"],
    sections: [{ title: "Figma co ban", duration: "8 gio", lessons: [{ title: "Lam quen Figma", duration: "20 phut", type: "Video", preview: true }] }],
  },
  {
    slug: "react-native-mobile-app",
    title: "React Native: Xay dung Mobile App",
    tagline: "Tao app iOS/Android bang React Native va Expo.",
    category: "Lap trinh",
    level: "Intermediate",
    language: "Tieng Viet",
    instructor: "Dao Tung",
    instructorTitle: "Full-stack mentor",
    rating: 4.7,
    reviews: 312,
    students: 3890,
    price: 899000,
    originalPrice: 1299000,
    duration: "36 gio",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    badge: "Bestseller",
    status: "Published",
    progress: 10,
    outcomes: ["Xay dung app mobile voi React Native", "Trien khai len App Store va Google Play"],
    requirements: ["Biet JavaScript co ban"],
    sections: [{ title: "React Native fundamentals", duration: "10 gio", lessons: [{ title: "Expo va moi truong", duration: "25 phut", type: "Video", preview: true }] }],
  },
  {
    slug: "data-science-python",
    title: "Data Science voi Python",
    tagline: "Phan tich du lieu, machine learning va truc quan hoa voi Python.",
    category: "AI & Data",
    level: "Intermediate",
    language: "Tieng Viet",
    instructor: "Minh Anh",
    instructorTitle: "AI product strategist",
    rating: 4.8,
    reviews: 287,
    students: 4230,
    price: 699000,
    originalPrice: 1199000,
    duration: "40 gio",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    badge: "New",
    status: "Published",
    outcomes: ["Phan tich du lieu voi Pandas", "Xay dung mo hinh ML co ban"],
    requirements: ["Biet Python co ban"],
    sections: [{ title: "Python cho Data Science", duration: "12 gio", lessons: [{ title: "Numpy va Pandas", duration: "35 phut", type: "Video", preview: true }] }],
  },
  {
    slug: "tieng-anh-cho-lap-trinh-vien",
    title: "Tieng Anh cho Lap trinh vien",
    tagline: "Cai thien ky nang doc tai lieu va giao tiep tieng Anh trong cong viec.",
    category: "Ngon ngu",
    level: "Beginner",
    language: "Tieng Viet",
    instructor: "Thu Trang",
    instructorTitle: "ESL chuyen gia",
    rating: 4.5,
    reviews: 654,
    students: 8210,
    price: 299000,
    duration: "22 gio",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80",
    badge: "Hot",
    status: "Published",
    outcomes: ["Doc hieu tai lieu ky thuat", "Viet email va report chuyen nghiep"],
    requirements: ["Tieng Anh co ban"],
    sections: [{ title: "English fundamentals", duration: "6 gio", lessons: [{ title: "Technical vocabulary", duration: "30 phut", type: "Video", preview: true }] }],
  },
]

export const allCourses = [...courses, ...moreCourses]

export const adminMetrics = [
  { label: "Hoc vien", value: "18,420", delta: "+12.4%" },
  { label: "Giang vien", value: "128", delta: "+6.1%" },
  { label: "Doanh thu thang", value: "1.8 ty", delta: "+18.7%" },
  { label: "Khoa hoc cho duyet", value: "24", delta: "Can xu ly" },
]

export const roadmap = [
  "Ha tang, Identity, OAuth, email verification, phan quyen",
  "Catalog khoa hoc, search, filter, detail, review, gio hang",
  "Checkout, MoMo/VNPay/ZaloPay, coupon, don hang, hoa don PDF",
  "Learning player, progress, note theo timestamp, Q&A, quiz",
  "Instructor course builder, analytics, doanh thu, rut tien",
  "Admin dashboard, user/course/order/category/coupon/report",
  "AI chatbot tu van khoa hoc va ho tro hoc tap",
  "SEO, performance, security hardening, testing, deployment",
]

export function formatVnd(value: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value)
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug)
}
