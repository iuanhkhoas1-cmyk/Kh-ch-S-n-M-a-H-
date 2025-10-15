import { Sparkles, Utensils, Wifi, Car } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Phòng Cao Cấp",
    description: "Thiết kế sang trọng với đầy đủ tiện nghi hiện đại",
  },
  {
    icon: Utensils,
    title: "Nhà Hàng 5 Sao",
    description: "Ẩm thực đẳng cấp quốc tế do đầu bếp chuyên nghiệp",
  },
  {
    icon: Wifi,
    title: "WiFi Tốc Độ Cao",
    description: "Kết nối internet miễn phí trong toàn bộ khách sạn",
  },
  {
    icon: Car,
    title: "Đưa Đón Sân Bay",
    description: "Dịch vụ đưa đón miễn phí 24/7",
  },
]

export function Features() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Tiện Nghi Đẳng Cấp
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mọi chi tiết được chăm chút tỉ mỉ để mang đến trải nghiệm hoàn hảo nhất
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-8 rounded-lg bg-card hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6">
                <feature.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
