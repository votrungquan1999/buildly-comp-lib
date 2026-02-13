"use client";

import { Badge } from "src/components";
import { BadgeDisplay } from "./components/BadgeDisplay";
import { ButtonDisplay } from "./components/ButtonDisplay";
import { CardDisplay } from "./components/CardDisplay";
import { InputDisplay } from "./components/InputDisplay";
import { ModalDisplay } from "./components/ModalDisplay";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-white/80 border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Buildly Component Library
          </h1>
          <p className="text-gray-600 mt-2">
            Premium React components built with Next.js 15 & Tailwind CSS v4
          </p>
          <div className="flex gap-2 justify-center mt-4">
            <Badge variant="primary">TypeScript</Badge>
            <Badge variant="success">Next.js 15</Badge>
            <Badge variant="info">Tailwind CSS</Badge>
            <Badge variant="warning">React Compiler</Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          <ButtonDisplay />
          <InputDisplay />
          <ModalDisplay />
          <CardDisplay />
          <BadgeDisplay />
        </div>
      </div>
    </div>
  );
}
