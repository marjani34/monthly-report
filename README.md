# Monthly Report Dashboard

A modern, responsive monthly report dashboard built with Next.js 15 and Tailwind CSS v4.

## Features

- ⚡ **Next.js 15** with App Router
- 🎨 **Tailwind CSS v4** for styling
- 📱 **Responsive Design** that works on all devices
- 🌙 **Dark Mode Support** with system preference detection
- 📊 **Dashboard Components** with beautiful cards and layouts
- 🔧 **TypeScript** for type safety
- 📝 **ESLint** for code quality

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd monthly-report
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
monthly-report/
├── src/
│   └── app/
│       ├── globals.css      # Global styles with Tailwind CSS
│       ├── layout.tsx       # Root layout component
│       └── page.tsx         # Home page with dashboard
├── public/                  # Static assets
├── package.json
├── tailwind.config.js       # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Adding New Components

Create new components in the `src/components/` directory:

```typescript
// src/components/StatsCard.tsx
interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
}

export default function StatsCard({ title, value, change, icon }: StatsCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      {/* Component content */}
    </div>
  );
}
```

### Styling

The project uses Tailwind CSS v4 with custom CSS variables for theming. You can modify the color scheme in `src/app/globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

Build the project and deploy the `out` directory:

```bash
npm run build
npm run start
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **Tailwind CSS v4** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **ESLint** - Code linting
- **Turbopack** - Fast bundler for development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).