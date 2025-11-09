# Meal Spotter Frontend

This is the frontend-only version of the Meal Spotter application. It contains all the UI components and pages without backend dependencies.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## 📦 What's Included

- ✅ Next.js 15 with App Router
- ✅ TypeScript configuration
- ✅ Tailwind CSS styling
- ✅ Shadcn/ui components
- ✅ Responsive design
- ✅ Modern UI components (Button, Card, Badge, etc.)
- ✅ Layout components (Navbar, Footer)
- ✅ Homepage with hero section
- ✅ Login and signup pages
- ✅ Static assets

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui
- **Icons:** Lucide React

## 📁 Project Structure

```
meal-spotter-frontend/
├── src/
│   ├── app/                # Next.js app directory
│   │   ├── login/         # Login page
│   │   ├── signup/        # Signup page
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Homepage
│   ├── components/        # Reusable components
│   │   ├── ui/           # UI components
│   │   └── layout/       # Layout components
│   └── lib/              # Utility functions
├── public/               # Static assets
└── ...
```

## 🎨 Features

- Modern, responsive design
- Gradient backgrounds and animations
- Mobile-friendly navigation
- Clean component architecture
- TypeScript for type safety
- Optimized for performance

## 🔧 Customization

You can easily customize:
- Colors in `globals.css`
- Components in `src/components/`
- Pages in `src/app/`
- Styling with Tailwind classes

## 📝 Notes

This is a frontend-only version. To add backend functionality:
1. Set up API routes in `src/app/api/`
2. Add database connections
3. Implement authentication
4. Add state management

## 🤝 Contributing

Feel free to customize and extend this frontend as needed for your project.