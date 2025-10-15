import { Dumbbell, Waves, Utensils, Wine, Sparkles, Calendar } from "lucide-react"

const services = [
  {
    icon: Dumbbell,
    title: "Phòng Gym",
    description: "Trang thiết bị hiện đại, mở cửa 24/7",
  },
  {
    icon: Waves,
    title: "Hồ Bơi",
    description: "Hồ bơi vô cực trên tầng thượng",
  },
  {
    icon: Utensils,
    title: "Nhà Hàng",
    description: "Ẩm thực Á - Âu đa dạng",
  },
  {
    icon: Wine,
    title: "Sky Bar",
    description: "Không gian thư giãn sang trọng",
  },
  {
    icon: Sparkles,
    title: "Spa & Massage",
    description: "Dịch vụ chăm sóc sức khỏe cao cấp",
  },
  {
    icon: Calendar,
    title: "Hội Nghị",
    description: "Phòng họp và sự kiện chuyên nghiệp",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Dịch Vụ Cao Cấp
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Trải nghiệm đầy đủ các tiện ích giải trí và thư giãn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="flex gap-4 p-6 rounded-lg bg-card hover:shadow-lg transition-shadow">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
