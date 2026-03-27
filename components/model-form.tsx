"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const services = [
  { value: "hair", label: "Hair услуги" },
  { value: "nail", label: "Nail услуги" },
  { value: "cosmetology", label: "Косметологические услуги" },
  { value: "makeup", label: "Makeup" },
]

const cities = [
  { value: "astana", label: "Астана" },
  { value: "almaty", label: "Алматы" },
]

export function ModelForm() {
  const { ref, isInView } = useInView({ threshold: 0.2 })
  const [service, setService] = useState("")
  const [city, setCity] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Заявка отправлена! Мы свяжемся с вами в ближайшее время.")
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 lg:py-28 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Приглашаем моделей на услуги{" "}
              <span className="gradient-text">по специальной цене</span>
            </h2>
            <p
              className={`text-muted-foreground transition-all duration-700 delay-100 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Оставьте свои контакты и мы внесем вас в портфолио моделей академии Салон красоты
            </p>
            <p
              className={`text-sm text-muted-foreground mt-2 transition-all duration-700 delay-150 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Время оказания услуг от 1.5 до 3 часов
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Ваше имя</label>
                <Input
                  type="text"
                  placeholder="Введите имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl bg-card border-border h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Телефон</label>
                <Input
                  type="tel"
                  placeholder="+7 (___) ___ __ __"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl bg-card border-border h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Выберите услугу</label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger className="rounded-xl bg-card border-border h-12">
                  <SelectValue placeholder="Выберите вариант из списка..." />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Город</label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger className="rounded-xl bg-card border-border h-12">
                  <SelectValue placeholder="Выберите вариант из списка..." />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 h-14 text-base font-semibold transition-all duration-300"
            >
              Оставить заявку
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
