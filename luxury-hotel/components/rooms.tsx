import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Maximize } from "lucide-react"

const rooms = [
  {
    name: "Phòng Deluxe",
    image: "/luxury-hotel-deluxe-room-modern-elegant.jpg",
    price: "2.500.000",
    size: "35m²",
    guests: "2 người",
    description: "Phòng sang trọng với view thành phố, đầy đủ tiện nghi cao cấp",
  },
  {
    name: "Phòng Suite",
    image: "/luxury-hotel-suite-room-spacious-elegant.jpg",
    price: "4.500.000",
    size: "55m²",
    guests: "3 người",
    description: "Không gian rộng rãi với phòng khách riêng biệt và ban công",
  },
  {
    name: "Presidential Suite",
    image: "/luxury-hotel-presidential-suite-premium-elegant.jpg",
    price: "8.500.000",
    size: "85m²",
    guests: "4 người",
    description: "Đỉnh cao của sự sang trọng với thiết kế độc đáo và dịch vụ butler",
  },
]

export function Rooms() {
  return (
    <section id="rooms" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Phòng & Suites
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Lựa chọn phòng nghỉ phù hợp với nhu cầu của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-serif font-semibold mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                  {room.name}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{room.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{room.guests}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-secondary">{room.price}₫</span>
                    <span className="text-sm text-muted-foreground">/đêm</span>
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">Đặt Ngay</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
