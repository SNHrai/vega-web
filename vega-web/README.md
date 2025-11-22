# Vega Web - Movie & Series Streaming Platform

A modern, responsive web application for streaming movies and TV series, migrated from the React Native Vega app.

## 🚀 Features

- **Ad-Free Streaming**: Watch movies and series without interruptions
- **Multiple Sources**: Access content from various providers
- **Multi-Audio & Subtitles**: Support for multiple audio tracks and subtitles
- **Watchlist**: Save your favorite content
- **Watch History**: Continue where you left off
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Fast & Modern**: Built with Next.js 14 and Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: @tanstack/react-query
- **Video Player**: Video.js with HLS support
- **Storage**: localForage (IndexedDB)
- **HTTP Client**: axios
- **Scraping**: cheerio
- **Icons**: lucide-react

## 📦 Installation

1. **Install dependencies:**
   ```bash
   cd vega-web
   yarn install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```

3. **Run development server:**
   ```bash
   yarn dev
   ```

4. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
vega-web/
├── public/              # Static assets
├── src/
│   ├── app/            # Next.js 14 App Router pages
│   │   ├── layout.tsx  # Root layout
│   │   ├── page.tsx    # Home page
│   │   ├── search/     # Search page
│   │   ├── movie/      # Movie details
│   │   ├── player/     # Video player
│   │   ├── watchlist/  # Watchlist page
│   │   ├── history/    # Watch history
│   │   └── settings/   # Settings page
│   ├── components/     # React components
│   │   ├── layout/     # Layout components
│   │   ├── movie/      # Movie-related components
│   │   ├── player/     # Video player components
│   │   └── ui/         # Reusable UI components
│   ├── lib/            # Shared business logic
│   │   ├── storage/    # Storage adapters
│   │   ├── providers/  # Content providers
│   │   ├── services/   # Services
│   │   ├── zustand/    # State stores
│   │   └── utils.ts    # Utility functions
│   ├── types/          # TypeScript types
│   └── styles/         # Global styles
├── tailwind.config.ts  # Tailwind configuration
├── next.config.js      # Next.js configuration
└── tsconfig.json       # TypeScript configuration
```

## 🚀 Build & Deployment

### Build for Production

```bash
yarn build
```

### Start Production Server

```bash
yarn start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/vega-web)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy!

### Deploy to Netlify

1. Build command: `yarn build`
2. Publish directory: `.next`
3. Configure environment variables
4. Deploy!

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  primary: '#FF6347',    // Main brand color
  secondary: '#000000',  // Secondary color
  tertiary: '#171717',   // Background shades
  quaternary: '#1a1a1a', // Card backgrounds
}
```

### Fonts

Fonts are configured in `src/app/layout.tsx` using Next.js font optimization.

## 🔧 Development Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⚠️ Disclaimer

Vega does not host or store any media files. All content is provided by third-party services. We are not responsible for the content or availability of the media.

## 🌟 Credits

Built with ❤️ by the Vega team. Based on the [Vega React Native app](https://github.com/Zenda-Cross/vega-app).
