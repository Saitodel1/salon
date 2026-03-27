"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Haircut() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/haircut-section.jpg"
                alt="TONI&GUY стрижки"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Стрижки по технике{" "}
              <span className="gradient-text">TONI&GUY</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Мы считаем, что идеальная стрижка должна смотреться одинаково хорошо, 
              как на выходе из парикмахерской, так и спустя несколько недель у вас дома.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Стрижки по технике TONI&GUY не требует долгих укладок и будет уместно 
              смотреться в любом контексте будь то свидание или офис со строгим дресс-кодом. 
              А еще мы не делим услуги по гендерному признаку, поэтому ждем вас на стрижку всей семьей :)
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent px-8 py-6 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-all duration-300"
            >
              <a href="tel:+77774580000">
                Записаться
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
