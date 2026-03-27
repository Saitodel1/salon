"use client"

import { useInView } from "@/hooks/use-in-view"
import Image from "next/image"

const services = [
  {
    title: "Party Look",
    price: "от 17000 тг",
    description: "Укладка + Макияж",
    image: "/images/service-makeup.jpg",
  },
  {
    title: "Окрашивание корней",
    price: "19000 тг – 23000 тг",
    description: "без учета красителя",
    image: "/images/service-hair.jpg",
  },
  {
    title: "Стрижка женская",
    price: "от 7000 тг",
    description: "",
    image: "/images/service-hair.jpg",
  },
  {
    title: "Стрижка мужская",
    price: "от 7000 тг",
    description: "",
    image: "/images/service-hair.jpg",
  },
  {
    title: "Чистка лица",
    price: "12000 тг",
    description: "8 этапная",
    image: "/images/service-face.jpg",
  },
  {
    title: "Маникюр + педикюр",
    price: "от 18000 тг",
    description: "c гелевым покрытием",
    image: "/images/service-nails.jpg",
  },
  {
    title: "Лазерная эпиляция",
    price: "от 10000 тг",
    description: "Бикини + подмышечные впадины + ноги, руки полностью",
    image: "/images/service-laser.jpg",
  },
  {
    title: "Экспресс укладка",
    price: "от 4000 тг",
    description: "на чистые волосы",
    image: "/images/service-hair.jpg",
  },
]

export function Services() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-background"
      ref={ref}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            НАШИ <span className="gradient-text">УСЛУГИ</span>
          </h2>
          <p
            className={`mt-4 text-muted-foreground transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Дарим Вам 5% бонусов с каждой услуги
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${150 + index * 50}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-xl font-bold gradient-text mb-1">
                  {service.price}
                </p>
                {service.description && (
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                )}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
