# Tasneem's Graphics Portfolio Website

A high-converting, trendy, and interactive single-page portfolio website for a Graphic Designer.

## Features

- **Modern Design**: Corporate structure with a colorful, playful soul
- **Smooth Animations**: Framer Motion powered animations throughout
- **Responsive**: Fully responsive design for all devices
- **Interactive Elements**: Custom cursor, hover effects, and scroll reveals
- **Performance Optimized**: Next.js 14 with App Router

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter (body), Syne (headings)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page combining all sections
│   └── globals.css      # Global styles and fonts
├── components/
│   ├── Navigation.tsx   # Sticky navigation bar
│   ├── Hero.tsx         # Hero section with animations
│   ├── VibeMarquee.tsx  # Scrolling text banner
│   ├── SelectedWorks.tsx # Portfolio gallery
│   ├── Services.tsx     # Services section
│   ├── About.tsx        # About section
│   └── Contact.tsx      # Contact/Footer section
└── ...
```

## Customization

- Update email in `components/Contact.tsx`
- Replace placeholder images with actual project images
- Modify colors in `tailwind.config.ts`
- Update social media links in `components/Contact.tsx`

## Build for Production

```bash
npm run build
npm start
```
