"use client";

import { useCallback, useEffect, useState } from "react";
import { LockClosed, LockOpen } from "./icons";

type PalleteItem = {
  color: string;
  locked: boolean;
};

const generaterandomHexColor = (): string => {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
  );
};

export default function PalleteGeneratorPage() {
  const [pallete, setPallete] = useState<PalleteItem[]>([]);
  const [copiedColorIndex, setCopiedColorIndex] = useState<number | null>(null);

  const handleGeneratePallete = useCallback(() => {
    setPallete((prev): PalleteItem[] => {
      if (pallete.length === 0) {
        return [
          { color: generaterandomHexColor(), locked: false },
          { color: generaterandomHexColor(), locked: false },
          { color: generaterandomHexColor(), locked: false },
          { color: generaterandomHexColor(), locked: false },
          { color: generaterandomHexColor(), locked: false },
        ];
      } else {
        return prev.map((item) =>
          item.locked
            ? item
            : { color: generaterandomHexColor(), locked: false }
        );
      }
    });
  }, [pallete.length]);

  const handleCopy = (colorToCopy: string, index: number) => {
    navigator.clipboard.writeText(colorToCopy);
    setCopiedColorIndex(index);

    setTimeout(() => {
      setCopiedColorIndex(null);
    }, 2000);
  };

  const toggleLock = (index: number) => {
    setPallete((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, locked: !item.locked } : item
      )
    );
  };

  useEffect(() => {
    handleGeneratePallete();
  }, [handleGeneratePallete]);

  return (
    <>
      <main className="bg-slate-900 min-h-screen flex flex-col justify-center items-center p-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Color Pallete Generator
          </h1>
          <p className="text-slate-400 mt-2">
            Klik tombol untuk mendapatkan palet warna
          </p>
        </div>

        <button
          className="bg-blue-600 text-white px-8 py-3 font-semibold text-lg rounded-full cursor-pointer hover:bg-blue-700 hover:scale-105 transition-transform"
          onClick={handleGeneratePallete}
        >
          Generate Pallete
        </button>

        <div className="flex flex-col md:flex-row gap-4">
          {pallete.map((color, index) => (
            <div
              key={index}
              className="text-center"
              onClick={() => handleCopy(color.color, index)}
            >
              <div className="flex flex-col justify-center items-center mt-8">
                <div className="bg-slate-600 p-2 rounded-full" onClick={() => toggleLock(index)}>
                  {color.locked ? <LockClosed /> : <LockOpen />}
                </div>
                <div
                  className="mt-4 w-32 h-48 rounded-md cursor-pointer group"
                  style={{ backgroundColor: color.color }}
                ></div>
              </div>

              <p className="font-mono mt-4 text-slate-400 bg-slate-700 rounded-md px-2 py-1">
                {color.color}
              </p>
              {copiedColorIndex === index && (
                <p className="font-mono mt-4 text-slate-400">Copied!</p>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
