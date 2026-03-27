"use client"

import { useInView } from "@/hooks/use-in-view"
import { Award, Palette, Users, Heart, CreditCard } from "lucide-react"

const benefits = [
  {
    icon: Award,
    title: "Высокое качество услуг",
    description: "Используем только премиальные материалы и современные технологии",
  },
  {
    icon: Palette,
    title: "Продуманный интерьер",
    description: "Создаем атмосферу комфорта и релаксации для каждого гостя",
  },
  {
    icon: Users,
    title: "Опытные мастера",
    description: "Команда профессионалов с международной сертификацией",
  },
  {
    icon: Heart,
    title: "Индивидуальный подход",
    description: "Подбираем процедуры с учетом ваших особенностей и пожеланий",
  },
]

const paymentMethods = [
  "Кредитной картой (Visa, Mastercard) через CloudPayments",
  "Кредитной картой (Visa, Mastercard) через ЮMoney",
]

export function Benefits() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section
      id="benefits"
      ref={ref}
      className="py-20 lg:py-28 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Наши <span className="gradient-text">преимущества</span>
          </h2>
          <p
            className={`mt-4 text-muted-foreground max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Каждый день мы работаем над тем, чтоб сделать наших гостей счастливее
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-lg hover:shadow-accent/5 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div
          className={`bg-card rounded-2xl p-8 border border-border transition-all duration-700 delay-500 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-5 h-5 text-accent" />
            <span className="font-semibold">Способы оплаты</span>
          </div>
          <ul className="space-y-2">
            {paymentMethods.map((method) => (
              <li key={method} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {method}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
