# X-Trend Fitness Website

A modern, responsive fitness website built with Next.js 16, React 19, and Tailwind CSS. This website showcases X-Trend Fitness gym located in Voluntari, Romania.

## Features

- 🏋️ Modern fitness gym website
- 📱 Fully responsive design
- 🎨 Dark theme with golden accents
- ⚡ Optimized for performance
- 🚀 Built with Next.js 16 App Router
- 🎯 SEO optimized
- 📊 Vercel Analytics integration

## Tech Stack

- **Framework**: Next.js 16.0.7
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI + shadcn/ui
- **TypeScript**: 5.x
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- pnpm 8.0.0 or higher

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd x-trend-fitness-website
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── contact/           # Contact page
│   ├── galerie/           # Gallery page
│   ├── preturi/           # Pricing page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Feature components
├── public/               # Static assets
└── lib/                  # Utility functions
```

## Deployment

This project is configured for deployment on Vercel.

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Your site will be deployed automatically on every push to the main branch

### Build Settings (Vercel)

- **Build Command**: `pnpm build`
- **Output Directory**: `.next`
- **Install Command**: `pnpm install`
- **Node Version**: 18.x or higher

## Environment Variables

No environment variables are required for basic functionality. If you need to add any, create a `.env.local` file:

```env
# Example (if needed)
NEXT_PUBLIC_API_URL=your_api_url
```

## License

Private project - All rights reserved

## Contact

For questions or support, please contact X-Trend Fitness.

