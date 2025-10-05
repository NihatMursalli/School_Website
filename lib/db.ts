// Simple JSON database using localStorage
export interface User {
  id: string
  username: string
  password: string
  role: "student" | "admin"
  name: string
}

export interface Article {
  id: string
  title: string
  content: string
  author: string
  date: string
  type: "news" | "article"
  category: "official-news" | "official-article" | "student-article"
}

// Initialize default data
const defaultUsers: User[] = [
  { id: "1", username: "admin", password: "admin123", role: "admin", name: "Admin" },
  { id: "2", username: "student1", password: "student123", role: "student", name: "Aysel Məmmədova" },
]

const defaultArticles: Article[] = [
  {
    id: "1",
    title: "Yeni Tədris İlinin Başlanması",
    content:
      "Hörmətli valideynlər və əziz şagirdlər! 175 nömrəli məktəbdə yeni tədris ili rəsmi olaraq başladı. Bütün şagirdlərimizi və müəllimlərimizi təbrik edirik!",
    author: "Admin",
    date: "2024-09-01",
    type: "news",
    category: "official-news",
  },
  {
    id: "2",
    title: "Elm Olimpiadası Nəticələri",
    content:
      "Məktəbimizin şagirdləri rayon elm olimpiadasında yüksək nəticələr əldə etdilər. Riyaziyyat fənni üzrə 3 medal, fizika üzrə 2 medal qazanıldı.",
    author: "Admin",
    date: "2024-10-15",
    type: "news",
    category: "official-news",
  },
  {
    id: "3",
    title: "Kitabxana Yeniləndi",
    content:
      "Məktəb kitabxanamız yeni kitablarla zənginləşdirildi. 500-dən çox yeni kitab əlavə edildi. Şagirdlərimiz indi daha geniş seçimdən istifadə edə bilərlər.",
    author: "Admin",
    date: "2024-11-20",
    type: "article",
    category: "official-article",
  },
  {
    id: "4",
    title: "İdman Yarışları",
    content: "Məktəblərarası futbol yarışında komandamız ikinci yeri tutdu. Bütün idmançılarımızı təbrik edirik!",
    author: "Aysel Məmmədova",
    date: "2024-12-05",
    type: "article",
    category: "student-article",
  },
]

export function getUsers(): User[] {
  if (typeof window === "undefined") return defaultUsers
  const stored = localStorage.getItem("users")
  return stored ? JSON.parse(stored) : defaultUsers
}

export function saveUsers(users: User[]) {
  if (typeof window === "undefined") return
  localStorage.setItem("users", JSON.stringify(users))
}

export function getArticles(): Article[] {
  if (typeof window === "undefined") return defaultArticles
  const stored = localStorage.getItem("articles")
  return stored ? JSON.parse(stored) : defaultArticles
}

export function saveArticles(articles: Article[]) {
  if (typeof window === "undefined") return
  localStorage.setItem("articles", JSON.stringify(articles))
}

export function login(username: string, password: string): User | null {
  const users = getUsers()
  return users.find((u) => u.username === username && u.password === password) || null
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem("currentUser")
  return stored ? JSON.parse(stored) : null
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user))
  } else {
    localStorage.removeItem("currentUser")
  }
}
