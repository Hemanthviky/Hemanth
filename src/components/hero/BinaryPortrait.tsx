"use client";

import { useEffect, useRef } from "react";
import { PORTRAIT_IMAGE } from "@/constants/images";

/** Draw the photo's luminance as real glyphs, without thousands of DOM nodes. */
export function BinaryPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const source = new Image();
    let frame = 0;
    let disposed = false;

    const draw = () => {
      if (disposed || !source.naturalWidth) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Retain facial detail on phones while keeping individual digits legible.
      const columns = Math.round(Math.min(160, Math.max(100, width / 3.5)));
      const cellWidth = width / columns;
      const cellHeight = cellWidth * 1.35;
      const rows = Math.ceil(height / cellHeight);
      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const pixels = sample.getContext("2d", { willReadFrequently: true });
      if (!pixels) return;
      pixels.drawImage(source, 0, 0, columns, rows);
      const { data } = pixels.getImageData(0, 0, columns, rows);
      context.font = `700 ${cellHeight}px monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const offset = (row * columns + col) * 4;
          const alpha = data[offset + 3] / 255;
          if (alpha < 0.08) continue;
          const light = (data[offset] * 0.2126 + data[offset + 1] * 0.7152 + data[offset + 2] * 0.0722) / 255;
          const shade = Math.round(12 + Math.pow(light, 1.5) * 182);
          context.fillStyle = `rgba(${Math.round(shade * 0.65)},${shade},${Math.round(shade * 0.78)},${alpha})`;
          const digit = ((col * 13 + row * 7 + col * row) % 11) < 5 ? "0" : "1";
          context.fillText(digit, (col + 0.5) * cellWidth, (row + 0.5) * cellHeight);
        }
      }
    };

    const scheduleDraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    source.onload = scheduleDraw;
    source.src = PORTRAIT_IMAGE.src;
    const observer = new ResizeObserver(scheduleDraw);
    observer.observe(canvas);
    return () => {
      disposed = true;
      source.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      role="img"
      aria-label="Portrait of Hemanth formed entirely from green binary digits, zeros and ones"
    >
      Hemanth’s portrait rendered in zeros and ones.
    </canvas>
  );
}
