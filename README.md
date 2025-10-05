# School NO.175 Website

A simple and modern school website for School NO.175 (МӘ```md file="README.md"
# School NO.175 Website

A simple and modern school website for School NO.175 (МӘКТӘВ) built with Next.js, featuring student and admin portals with article posting capabilities.

## Features

### For Everyone
- 🏠 **Homepage** - Welcome page with school information and latest articles
- 📰 **News & Articles** - Browse official school news, articles, and student submissions
- 📱 **Mobile Responsive** - Works seamlessly on all devices
- 🌐 **Bilingual Support** - Interface in Azerbaijani

### For Students
- 👤 **Student Login** - Secure authentication for students
- 📝 **Post Articles** - Students can write and publish their own articles
- 📊 **Dashboard** - View all articles (official news, articles, and student posts)
- 🔐 **Registration** - New students can create accounts

### For Admins
- 🔑 **Admin Login** - Administrative access
- ✍️ **Post Official Content** - Create official school news and articles
- 📋 **Content Management** - Manage all school content

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **localStorage** - Simple JSON database (no backend required)

## Getting Started

### Installation

1. Clone or download the project
2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Accounts

#### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Permissions:** Can post official news and articles

#### Student Account
- **Username:** `student1`
- **Password:** `student123`
- **Permissions:** Can post student articles

You can also create new accounts using the registration page!

## How to Use

### Registration
1. Go to `/register` or click "Qeydiyyatdan keçin" on the login page
2. Fill in your name, username, and password
3. Select your role (Student or Admin)
4. Click "Qeydiyyatdan keç" to create your account

### Login
1. Go to `/login` or click "Daxil Ol" in the navigation
2. Enter your username and password
3. Click "Daxil Ol" to log in

### Posting Articles

#### As Admin (Official Content)
1. Log in with admin credentials
2. Go to `/post` from the dashboard
3. Choose between "Xəbər" (News) or "Məqalə" (Article)
4. Write your title and content
5. Click "Dərc Et" to publish

#### As Student
1. Log in with student credentials
2. Go to `/student-post` from the dashboard
3. Write your article title and content
4. Click "Dərc Et" to publish

### Viewing Articles
- Visit `/dashboard` to see all articles
- Use the filter tabs to view:
  - **Xəbərlər** - Official school news
  - **Məqalələr** - Official articles
  - **Tələbə Məqalələri** - Student articles
- Click on any article to read the full content

## Project Structure

\`\`\`
school-175/
├── app/
│   ├── dashboard/          # Main dashboard with all articles
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── post/               # Admin article posting
│   ├── student-post/       # Student article posting
│   ├── news/[id]/          # Individual article pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── navigation.tsx      # Header navigation
│   └── footer.tsx          # Footer component
├── lib/
│   └── db.ts               # JSON database utilities
└── public/
    └── images/             # Images and assets
\`\`\`

## Data Storage

This project uses **localStorage** as a simple JSON database. All data (users and articles) is stored in your browser's localStorage:

- **Users:** Stored under the key `school175_users`
- **Articles:** Stored under the key `school175_articles`

### Default Data

The app comes with:
- 2 demo users (admin and student1)
- 3 sample articles

All data persists in your browser until you clear localStorage.

## Customization

### Changing Colors
Edit `app/globals.css` to modify the color scheme:
- `--primary` - Main navy blue color
- `--accent` - Yellow/gold accent color
- `--background` - Page background
- `--foreground` - Text color

### Adding More Features
The codebase is simple and easy to extend:
- Add new pages in the `app/` directory
- Create new components in `components/`
- Extend the database functions in `lib/db.ts`

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Notes

- This is a client-side only application (no backend server)
- Data is stored locally in the browser
- Clearing browser data will reset all content
- For production use, consider migrating to a real database

## Support

For issues or questions about School NO.175, please contact the school administration.

## License

This project is for educational purposes for School NO.175.
