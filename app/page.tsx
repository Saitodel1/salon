import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Franchise } from "@/components/franchise"
import { Haircut } from "@/components/haircut"
import { Benefits } from "@/components/benefits"
import { About } from "@/components/about"
import { ModelForm } from "@/components/model-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Franchise />
      <Haircut />
      <Benefits />
      <About />
      <ModelForm />
      <Footer />
    </main>
  )
}
