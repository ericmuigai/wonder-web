# WonderWeb - Next.js

A beautifully designed website discovery platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Beautiful Design**: Glass-morphism UI with smooth animations
- 📱 **Mobile First**: Fully responsive design optimized for all devices
- 🌈 **Dynamic Backgrounds**: Animated gradient backgrounds
- 🔍 **Smart Categories**: Filter websites by category
- 🎲 **Random Discovery**: Find websites randomly with one click
- ⚡ **Fast Performance**: Built with Next.js for optimal performance
- 🎯 **TypeScript**: Fully typed for better development experience

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd wonderweb-nextjs
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js 13+ App Router
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── Header.tsx      # Navigation header
│   ├── HeroSection.tsx # Hero section with CTA
│   ├── FeaturesSection.tsx
│   ├── CategoriesSection.tsx
│   ├── DiscoverSection.tsx
│   ├── AboutSection.tsx
│   ├── FAQSection.tsx
│   ├── Footer.tsx
│   └── Modal.tsx       # Modal component
└── data/
    └── websites.ts     # Website data and utilities
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety and better DX
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: State management and side effects
- **Font Awesome**: Icon library

## Customization

### Adding New Websites

Edit `src/data/websites.ts` to add new websites:

```typescript
{
  name: "Your Website",
  url: "https://yourwebsite.com",
  category: "creative", // creative | games | learning | tools | weird
  description: "Description of your website",
  icon: "fas fa-icon-name"
}
```

### Styling

The project uses Tailwind CSS with custom configurations in `tailwind.config.js`. Global styles and animations are in `src/app/globals.css`.

## Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Author

**[Your Name]**
- GitHub: [@ericmuigai](https://github.com/ericmuigai)
- Website: [wonderweb.debuggedsoftware.com](https://wonderweb.debuggedsoftware.com)


## License

This project is open source and available under the MIT License.
