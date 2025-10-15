import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Rooms } from "@/components/rooms"
import { Services } from "@/components/services"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { ChatbotScript } from "@/components/chatbot-script"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Rooms />
      <Services />
      <Contact />
      <Footer />
      <ChatbotScript />
    </main>
  )
}
