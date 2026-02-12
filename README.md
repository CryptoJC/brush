# Fibonacci Spiral Art Generator

A beautiful mobile-friendly web app that generates abstract art using random colored brush strokes arranged in a Fibonacci spiral pattern.

![Fibonacci Spiral Art](https://img.shields.io/badge/Canvas-1000x1000-blue) ![React](https://img.shields.io/badge/React-18.2.0-61dafb) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4.0-38bdf8)

## Features

- 🎨 **1000×1000 pixel canvas** - High-resolution artwork generation
- 🌀 **Fibonacci spiral pattern** - Brush strokes follow the golden ratio
- 🎭 **Random vibrant colors** - Each stroke uses unique HSL colors
- 🖌️ **Abstract brush strokes** - Organic, flowing shapes with gradients
- 📱 **Mobile responsive** - Works on all screen sizes
- 💾 **Download option** - Save your generated artwork as PNG
- 🔄 **Regenerate button** - Create unlimited unique pieces

## Demo

Each generation creates a completely unique piece of abstract art based on the Fibonacci sequence and random color generation.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/fibonacci-spiral-art.git
cd fibonacci-spiral-art
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## How It Works

The app uses the Fibonacci sequence to create expanding squares that spiral outward from the center of the canvas. Each section is filled with multiple abstract brush strokes in random colors, creating a unique piece of art every time.

The Fibonacci spiral is a mathematical pattern found throughout nature, from seashells to galaxies, representing the golden ratio (φ ≈ 1.618).

## Technologies Used

- **React** - UI framework
- **HTML5 Canvas** - For drawing graphics
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server

## License

MIT License - feel free to use this code for your own projects!

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
