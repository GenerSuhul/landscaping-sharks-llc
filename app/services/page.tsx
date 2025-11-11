import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Sprout, Droplets, TreeDeciduous, Paintbrush, Square, Fence, Waves, Wind } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Leaf,
    title: "Lawn Care & Maintenance",
    description:
      "Keep your lawn healthy, green, and beautiful year-round with our comprehensive maintenance services including mowing, edging, fertilization, and weed control.",
    image: "/perfect-green-lawn-maintenance.jpg",
  },
  {
    icon: Sprout,
    title: "Artificial Turf Installation",
    description:
      "Enjoy a lush, green lawn without the maintenance. Our premium artificial turf solutions are perfect for residential and commercial properties.",
    image: "/artificial-turf-installation-modern-lawn.jpg",
  },
  {
    icon: Leaf,
    title: "Sod Installation",
    description:
      "Get an instant lawn with professional sod installation. We use only the highest quality sod for a beautiful, established look immediately.",
    image: "/fresh-sod-installation-green-grass.jpg",
  },
  {
    icon: Waves,
    title: "Rock Installation",
    description:
      "Enhance your landscape with decorative rock installations. From river rock to decorative stone, we create stunning, low-maintenance designs.",
    image: "/decorative-rock-landscaping-garden.jpg",
  },
  {
    icon: Droplets,
    title: "Irrigation Systems",
    description:
      "Efficient, automated watering systems designed to keep your landscape healthy while conserving water and reducing your utility bills.",
    image: "/irrigation-sprinkler-system-lawn.jpg",
  },
  {
    icon: TreeDeciduous,
    title: "Tree Trimming & Removal",
    description:
      "Professional tree services to maintain health, improve aesthetics, and ensure safety. From pruning to complete removal, we handle it all.",
    image: "/tree-trimming-service-professional.jpg",
  },
  {
    icon: Paintbrush,
    title: "Landscaping Design & Remodeling",
    description:
      "Transform your outdoor space with custom landscaping design. We bring your vision to life with creative, functional designs.",
    image: "/beautiful-landscape-design-garden-flowers.jpg",
  },
  {
    icon: Square,
    title: "Paver Patios & Walkways",
    description:
      "Create elegant outdoor living spaces with custom paver installations. Perfect for patios, walkways, driveways, and more.",
    image: "/paver-patio-outdoor-living-space.jpg",
  },
  {
    icon: Fence,
    title: "Retaining Walls",
    description:
      "Functional and beautiful retaining walls that prevent erosion, create level spaces, and add visual interest to your landscape.",
    image: "/retaining-wall-landscaping-stone.jpg",
  },
  {
    icon: Wind,
    title: "Fall & Spring Cleanups",
    description:
      "Seasonal cleanup services to prepare your landscape for changing weather. Leaf removal, debris clearing, and property preparation.",
    image: "/yard-cleanup-raking-leaves-spring.jpg",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-12 sm:pb-16 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 text-foreground uppercase tracking-wide animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms] px-4">
            Comprehensive landscaping solutions for residential and commercial properties across Denver, CO
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-8 sm:space-y-12">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`border-none shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                  index % 2 === 0 ? "bg-white" : "bg-accent"
                }`}
              >
                <CardContent className="p-0">
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 0 ? "" : "lg:grid-flow-dense"}`}
                  >
                    <div
                      className={`p-6 sm:p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? "" : "lg:col-start-2"}`}
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <service.icon size={28} className="text-white sm:w-8 sm:h-8" />
                      </div>
                      <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-3 sm:mb-4 text-foreground">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <Link href="/contact">
                        <Button className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-heading font-semibold uppercase tracking-wide">
                          Request Quote
                          <ArrowRight className="ml-2" size={18} />
                        </Button>
                      </Link>
                    </div>
                    <div
                      className={`relative aspect-[4/3] lg:aspect-auto min-h-[250px] lg:min-h-[400px] overflow-hidden ${
                        index % 2 === 0 ? "" : "lg:col-start-1 lg:row-start-1"
                      }`}
                    >
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 uppercase tracking-wide">
            Ready to Get Started?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Contact us today for a free consultation and quote
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-heading font-semibold text-base sm:text-lg uppercase tracking-wide shadow-xl h-12 sm:h-14 px-6 sm:px-8"
            >
              Get Your Free Quote
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
