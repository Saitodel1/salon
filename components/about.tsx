"use client"

import { useInView } from "@/hooks/use-in-view"

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="py-20 lg:py-28 bg-card" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-8 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            О <span className="gradient-text">Салон красоты</span>
          </h2>
          
          <p
            className={`text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Салон красоты — это международная сеть салонов красоты нового формата, которая 
            вовлекает сообщество в бережное отношение к себе и к своим ресурсам.
          </p>
          
          <p
            className={`text-muted-foreground leading-relaxed mb-8 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Наши клиенты выбирают комбинированные бьюти и уходовые процедуры, органическую 
            космоцевтику, автоматизированные системы записи и напоминания о визите, 
            возможность быстро дать обратную связь.
          </p>
          
          <p
            className={`text-muted-foreground leading-relaxed transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Благодаря технологическому подходу Салон красоты делает красоту и уход за собой 
            доступными для вас в любой момент.
          </p>

          {/* Decorative line */}
          <div
            className={`w-24 h-1 bg-accent mx-auto mt-12 rounded-full transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 scale-100" : "opacity-0 scale-0"
            }`}
          />
        </div>
      </div>
    </section>
  )
}
