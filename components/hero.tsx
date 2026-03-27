"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Салон красоты"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm text-accent mb-6 transition-all duration-700 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Дарим Вам 5% бонусов с каждой услуги
          </div>

          {/* Main heading */}
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6 transition-all duration-700 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block text-balance">Салон красоты</span>
            <span className="block gradient-text">нового формата</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed transition-all duration-700 delay-200 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Салон красоты — международная сеть салонов красоты, которая делает красоту 
            и уход за собой доступными для вас в любой момент.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent px-8 py-6 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-all duration-300 hover:scale-105"
            >
              <a href="tel:+77774580000">
                Позвонить
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-foreground/20 px-8 py-6 text-base font-semibold hover:bg-foreground/10 transition-all duration-300"
            >
              <a
                href="https://wa.me/77774580000"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Location info */}
          <div
            className={`mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm text-muted-foreground transition-all duration-700 delay-400 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>10:00 – 20:00, без выходных</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>Мәңгілік Ел проспект, 53</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards - Desktop only */}
      <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2">
        <div
          className={`bg-card/80 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-border/50 max-w-xs transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          }`}
        >
          <p className="text-lg font-semibold mb-2">Салон красоты</p>
          <p className="text-sm text-muted-foreground mb-4">Мәңгілік Ел проспект, 53</p>
          <p className="text-2xl font-bold gradient-text">+7 777 458 00 00</p>
        </div>
      </div>
    </section>
  )
}
