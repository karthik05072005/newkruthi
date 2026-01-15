import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RotatingBabyShootImage from "@/components/RotatingBabyShootImage";
import RotatingCandidWeddingImage from "@/components/RotatingCandidWeddingImage";
import RotatingEngagementImage from "@/components/RotatingEngagementImage";
import RotatingMaternityImage from "@/components/RotatingMaternityImage";
import RotatingPreWeddingImage from "@/components/RotatingPreWeddingImage";
import RotatingPortraitsImage from "@/components/RotatingPortraitsImage";
import babyShoot from "@/assets/baby-shoot.jpg";
import maternity from "@/assets/maternity.jpg";
import engagement from "@/assets/engagement.jpg";
import preWedding from "@/assets/pre-wedding.jpg";
import candidWedding from "@/assets/candid-wedding.jpg";
import portrait from "@/assets/portrait.jpg";

// Testimonial data
const testimonials = [
  {
    name: "Arjun & Priya",
    role: "Wedding Client",
    content: "KRUTHI KAPTURES made our wedding day absolutely magical. Every photo tells a story, and they captured emotions we didn't even know we had. Truly exceptional work!",
    rating: 5,
    image: "/placeholder-avatar-1.jpg"
  },
  {
    name: "Rahul & Neha",
    role: "Pre-Wedding Client",
    content: "We wanted something different for our pre-wedding, and KRUTHI KAPTURES delivered beyond our expectations. Creative, artistic, and absolutely stunning!",
    rating: 5,
    image: "/placeholder-avatar-2.jpg"
  }
];

// Service data
const services = [
  {
    title: "Baby Shoot",
    description: "Capture the innocence and joy of your little one. Professional baby photography that preserves precious moments forever.",
    image: "rotating-baby-shoot",
    link: "/baby-shoot"
  },
  {
    title: "Maternity",
    description: "Celebrate the beautiful journey of motherhood. Elegant maternity photography that honors this special time.",
    image: "rotating-maternity",
    link: "/maternity"
  },
  {
    title: "Engagement",
    description: "Document the excitement and love of your engagement. Intimate portraits that showcase your unique bond.",
    image: "rotating-engagement",
    link: "/engagement"
  },
  {
    title: "Pre-Wedding",
    description: "Create unforgettable memories before your big day. Artistic pre-wedding shoots at stunning locations.",
    image: "rotating-pre-wedding",
    link: "/pre-wedding"
  },
  {
    title: "Candid Wedding",
    description: "Natural, unposed moments captured with artistic flair. We become invisible observers, documenting genuine emotions.",
    image: "rotating-candid-wedding",
    link: "/candid-wedding"
  },
  {
    title: "Portraits",
    description: "Professional portrait sessions that reveal your personality and essence. From corporate headshots to artistic portraits.",
    image: "rotating-portraits",
    link: "/portraits"
  }
];

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-body text-sm text-primary tracking-wider uppercase mb-4 block animate-fade-up">
              Premium Photography & Videography
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mb-6 animate-fade-up delay-100">
              KRUTHI KAPTURES
            </h1>
            <p className="font-body text-xl text-muted-foreground animate-fade-up delay-200 mb-8">
              Capturing life's precious moments with artistic vision and passion. Professional photography services for all your special occasions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
              <Button size="xl" asChild>
                <a href="#services">Explore Services</a>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Images Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Baby Shoot */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/baby-shoot'}>
              <RotatingBabyShootImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Baby Shoot</h3>
                  <p className="text-white/80">Precious moments captured</p>
                </div>
              </div>
            </div>

            {/* Maternity */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/maternity'}>
              <RotatingMaternityImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Maternity</h3>
                  <p className="text-white/80">Beautiful journey celebrated</p>
                </div>
              </div>
            </div>

            {/* Engagement */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/engagement'}>
              <RotatingEngagementImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Engagement</h3>
                  <p className="text-white/80">Love story begins</p>
                </div>
              </div>
            </div>

            {/* Pre-Wedding */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/pre-wedding'}>
              <RotatingPreWeddingImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Pre-Wedding</h3>
                  <p className="text-white/80">Memories before forever</p>
                </div>
              </div>
            </div>

            {/* Candid Wedding */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/candid-wedding'}>
              <RotatingCandidWeddingImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Candid Wedding</h3>
                  <p className="text-white/80">Real moments captured</p>
                </div>
              </div>
            </div>

            {/* Portraits */}
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => window.location.href = '/portraits'}>
              <RotatingPortraitsImage />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <h3 className="text-xl font-semibold text-white">Portraits</h3>
                  <p className="text-white/80">Essence revealed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-sm text-primary tracking-wider uppercase mb-4 block animate-fade-up">
              Our Expertise
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 animate-fade-up delay-100">
              Photography Services
            </h2>
            <p className="font-body text-muted-foreground animate-fade-up delay-200">
              From intimate portraits to grand celebrations, we offer a comprehensive range of photography services tailored to capture your most precious moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 hover:shadow-lg transition-shadow duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => window.location.href = service.link}
              >
                <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-4">
                  {service.image === "rotating-baby-shoot" && <img src={babyShoot} alt={service.title} className="w-full h-full object-cover" />}
                  {service.image === "rotating-maternity" && <img src={maternity} alt={service.title} className="w-full h-full object-cover" />}
                  {service.image === "rotating-engagement" && <img src={engagement} alt={service.title} className="w-full h-full object-cover" />}
                  {service.image === "rotating-pre-wedding" && <img src={preWedding} alt={service.title} className="w-full h-full object-cover" />}
                  {service.image === "rotating-candid-wedding" && <img src={candidWedding} alt={service.title} className="w-full h-full object-cover" />}
                  {service.image === "rotating-portraits" && <img src={portrait} alt={service.title} className="w-full h-full object-cover" />}
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <Button variant="ghost" size="sm" className="group-hover:text-primary">
                  Learn More →
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-sm text-primary tracking-wider uppercase mb-4 block animate-fade-up">
              Client Love
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 animate-fade-up delay-100">
              What Our Clients Say
            </h2>
            <p className="font-body text-muted-foreground animate-fade-up delay-200">
              Don't just take our word for it. Here's what our amazing clients have to say about their experience with KRUTHI KAPTURES.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-foreground italic mb-4">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="bg-muted rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <span className="font-semibold text-foreground">A</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-4 animate-fade-up">
              Ready to Capture Your Story?
            </h2>
            <p className="text-white/90 mb-8 animate-fade-up delay-100 max-w-2xl mx-auto">
              Let us preserve your most precious moments with professional photography that speaks to your heart. Get in touch today to discuss your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-200">
              <Button size="xl" variant="secondary" asChild>
                <a href="/contact">Book a Session</a>
              </Button>
              <Button size="xl" variant="ghost" asChild>
                <a href="/about">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Index;