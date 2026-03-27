"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Franchise() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-gradient-to-br from-accent/20 via-accent/10 to-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col lg:flex-row items-center justify-between gap-8 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Открой свой салон красоты{" "}
              <span className="gradient-text">вместе с нами!</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Станьте частью международной сети салонов красоты Салон красоты. 
              Готовая бизнес-модель, поддержка и обучение.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-foreground text-background px-8 py-6 text-base font-semibold hover:bg-foreground/90 transition-all duration-300 group"
          >
            <a href="#contact">
              Узнать подробнее
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
