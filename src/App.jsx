import React, { useEffect, useRef, useState } from 'react';

export default function App() {
  const canvasRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate Fibonacci sequence up to a certain number
  const generateFibonacci = (max) => {
    const fib = [1, 1];
    while (fib[fib.length - 1] + fib[fib.length - 2] < max) {
      fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    }
    return fib;
  };

  // Generate random vibrant color
  const randomColor = () => {
    const hue = Math.random() * 360;
    const saturation = 60 + Math.random() * 40;
    const lightness = 45 + Math.random() * 30;
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  // Draw brush stroke along a curve
  const drawBrushStroke = (ctx, x, y, angle, length, width, color) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    const gradient = ctx.createLinearGradient(0, 0, length, 0);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.5, color);
    gradient.addColorStop(1, color.replace(/[\d.]+(?=\))/, (match) => parseFloat(match) * 0.3));
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    
    // Create organic brush stroke shape
    const segments = 20;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = t * length;
      const y = Math.sin(t * Math.PI * 2) * width * 0.3;
      const currentWidth = width * (1 - Math.abs(t - 0.5) * 0.5);
      
      if (i === 0) {
        ctx.moveTo(x, y - currentWidth / 2);
      }
      ctx.lineTo(x, y - currentWidth / 2);
    }
    
    for (let i = segments; i >= 0; i--) {
      const t = i / segments;
      const x = t * length;
      const y = Math.sin(t * Math.PI * 2) * width * 0.3;
      const currentWidth = width * (1 - Math.abs(t - 0.5) * 0.5);
      ctx.lineTo(x, y + currentWidth / 2);
    }
    
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
  };

  const generateArt = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    const ctx = canvas.getContext('2d');
    
    // Clear canvas with a base color
    const baseHue = Math.random() * 360;
    ctx.fillStyle = `hsl(${baseHue}, 20%, 95%)`;
    ctx.fillRect(0, 0, 1000, 1000);

    // Get Fibonacci numbers
    const fibSequence = generateFibonacci(500);
    
    // Start from center
    let x = 500;
    let y = 500;
    let angle = 0;
    let direction = 0; // 0: right, 1: up, 2: left, 3: down
    
    // Draw squares following Fibonacci spiral
    const scale = 0.8; // Scale factor to fit in canvas
    
    for (let i = 2; i < fibSequence.length; i++) {
      const size = fibSequence[i] * scale;
      
      // Draw multiple brush strokes in this section
      const numStrokes = Math.floor(size / 8) + 5;
      
      for (let j = 0; j < numStrokes; j++) {
        const strokeColor = randomColor();
        
        // Random position within current Fibonacci square
        let strokeX, strokeY;
        
        switch (direction % 4) {
          case 0: // right
            strokeX = x + Math.random() * size;
            strokeY = y - Math.random() * size;
            break;
          case 1: // up
            strokeX = x + Math.random() * size;
            strokeY = y + Math.random() * size;
            break;
          case 2: // left
            strokeX = x - Math.random() * size;
            strokeY = y + Math.random() * size;
            break;
          case 3: // down
            strokeX = x - Math.random() * size;
            strokeY = y - Math.random() * size;
            break;
        }
        
        const strokeLength = 20 + Math.random() * size * 0.5;
        const strokeWidth = 5 + Math.random() * 15;
        const strokeAngle = angle + (Math.random() - 0.5) * 0.5;
        
        drawBrushStroke(ctx, strokeX, strokeY, strokeAngle, strokeLength, strokeWidth, strokeColor);
      }
      
      // Update position for next square
      switch (direction % 4) {
        case 0: // right
          x += size;
          angle = Math.PI / 2;
          break;
        case 1: // up
          y += size;
          angle = Math.PI;
          break;
        case 2: // left
          x -= size;
          angle = -Math.PI / 2;
          break;
        case 3: // down
          y -= size;
          angle = 0;
          break;
      }
      
      direction++;
    }
    
    setIsGenerating(false);
  };

  useEffect(() => {
    generateArt();
  }, []);

  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'fibonacci-spiral-art.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Fibonacci Spiral Art
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Abstract brush strokes following the golden ratio
        </p>
        
        <div className="bg-white rounded-lg shadow-2xl p-4 mb-4">
          <div className="overflow-auto max-h-[70vh] flex justify-center">
            <canvas
              ref={canvasRef}
              width={1000}
              height={1000}
              className="max-w-full h-auto border-2 border-gray-200 rounded"
            />
          </div>
        </div>
        
        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={generateArt}
            disabled={isGenerating}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating...' : 'Generate New Art'}
          </button>
          
          <button
            onClick={downloadImage}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Download Image
          </button>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Each generation creates a unique piece of art</p>
          <p>Canvas size: 1000×1000 pixels</p>
        </div>
      </div>
    </div>
  );
}
