"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Quote, Star } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    category: "residential",
    title: "Modern Backyard Oasis",
    description: "Complete backyard transformation with paver patio, artificial turf, and landscape lighting",
    before: "/overgrown-backyard-before-renovation.jpg",
    after: "/modern-backyard-patio-artificial-turf-beautiful.jpg",
  },
  {
    category: "residential",
    title: "Front Yard Curb Appeal",
    description: "Fresh sod installation, rock landscaping, and decorative plants",
    before: "/placeholder.svg?height=500&width=700",
    after: "/placeholder.svg?height=500&width=700",
  },
  {
    category: "commercial",
    title: "Office Complex Landscaping",
    description: "Professional landscape design with irrigation system and seasonal maintenance",
    before: "/placeholder.svg?height=500&width=700",
    after: "/placeholder.svg?height=500&width=700",
  },
  {
    category: "residential",
    title: "Retaining Wall & Garden",
    description: "Multi-level retaining walls with integrated garden beds and lighting",
    before: "/placeholder.svg?height=500&width=700",
    after: "/placeholder.svg?height=500&width=700",
  },
  {
    category: "commercial",
    title: "Restaurant Outdoor Dining",
    description: "Custom paver patio with planters and ambient lighting",
    before: "/placeholder.svg?height=500&width=700",
    after: "/placeholder.svg?height=500&width=700",
  },
  {
    category: "residential",
    title: "Pool Area Renovation",
    description: "Travertine pavers, tropical landscaping, and decorative rock",
    before: "/placeholder.svg?height=500&width=700",
    after: "/placeholder.svg?height=500&width=700",
  },
]

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Denver, CO",
    rating: 5,
    text: "Landscaping Sharks transformed our backyard into a paradise! The team was professional, punctual, and the quality of work exceeded our expectations. Highly recommend!",
    project: "Backyard Renovation",
  },
  {
    name: "Michael Rodriguez",
    location: "Aurora, CO",
    rating: 5,
    text: "From start to finish, the experience was fantastic. They listened to our ideas and created a beautiful front yard that increased our home's curb appeal dramatically.",
    project: "Front Yard Landscaping",
  },
  {
    name: "Jennifer Lee",
    location: "Lakewood, CO",
    rating: 5,
    text: "Best landscaping company in Denver! They installed our irrigation system and artificial turf. No more watering worries and our yard looks perfect year-round.",
    project: "Turf & Irrigation",
  },
]

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [sliderPosition, setSliderPosition] = useState(50)

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl group cursor-pointer">
      {/* After Image (Full) */}
      <img
        src={after || "/placeholder.svg"}
        alt={`${title} - After`}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before Image (Clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
        <img
          src={before || "/placeholder.svg"}
          alt={`${title} - Before`}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-0.5 h-4 bg-foreground" />
            <div className="w-0.5 h-4 bg-foreground" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-foreground/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-semibold">
        After
      </div>

      {/* Input Range */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
    </div>
  )
}

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredProjects = activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab)

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground uppercase tracking-wide animate-fade-in-up">
            Our Work
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            See the transformations we've created for our satisfied clients across Denver
          </p>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="all" className="font-heading font-semibold uppercase">
                All
              </TabsTrigger>
              <TabsTrigger value="residential" className="font-heading font-semibold uppercase">
                Residential
              </TabsTrigger>
              <TabsTrigger value="commercial" className="font-heading font-semibold uppercase">
                Commercial
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredProjects.map((project, index) => (
                  <Card key={index} className="border-none shadow-lg overflow-hidden">
                    <CardContent className="p-0">
                      <BeforeAfterSlider before={project.before} after={project.after} title={project.title} />
                      <div className="p-6">
                        <h3 className="font-heading font-bold text-2xl mb-2 text-foreground">{project.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-foreground uppercase tracking-wide">
              Client Testimonials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Hear what our clients have to say about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote size={32} className="text-primary/20 mb-4" />
                  <p className="text-foreground mb-4 leading-relaxed italic">{testimonial.text}</p>
                  <div className="border-t border-border pt-4">
                    <p className="font-heading font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    <p className="text-sm text-primary font-semibold mt-1">{testimonial.project}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 uppercase tracking-wide">
            Start Your Transformation Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed">Let's create something beautiful together</p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-heading font-semibold text-lg uppercase tracking-wide shadow-xl h-14 px-8"
            >
              Get Your Free Quote
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
