import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import RotatingBabyShootImage from "@/components/RotatingBabyShootImage";
import RotatingCandidWeddingImage from "@/components/RotatingCandidWeddingImage";
import RotatingEngagementImage from "@/components/RotatingEngagementImage";
import RotatingMaternityImage from "@/components/RotatingMaternityImage";
import RotatingPreWeddingImage from "@/components/RotatingPreWeddingImage";
import RotatingPortraitsImage from "@/components/RotatingPortraitsImage";

import candidVideo from "@/assets/candid-video.jpg";
import candidWedding from "@/assets/candid-wedding.jpg";
import engagement from "@/assets/engagement.jpg";
import portrait from "@/assets/portrait.jpg";
import preWedding from "@/assets/pre-wedding.jpg";
import maternity from "@/assets/maternity.jpg";
import events from "@/assets/events.jpg";
import traditionalWedding from "@/assets/traditional-wedding.jpg";
import birthdayShoot from "@/assets/birthday-shoot.jpg";
import productShoot from "@/assets/product-shoot.jpg";
import fashionShoot from "@/assets/fashion-shoot.jpg";

const services = [
  {
    title: "Baby Shoot",
    description: "Capture the innocence and joy of your little one. Professional baby photography that preserves precious moments forever.",
    image: "rotating-baby-shoot", // Special identifier for rotating images
    link: "/baby-shoot"
  },
  {
    title: "Maternity",
    description: "Celebrate the beautiful journey of motherhood. Elegant maternity photography that honors this special time.",
    image: "rotating-maternity", // Special identifier for rotating images
    link: "/maternity"
  },
  {
    title: "Engagement",
    description: "Document the excitement and love of your engagement. Intimate portraits that showcase your unique bond.",
    image: "rotating-engagement", // Special identifier for rotating images
    link: "/engagement"
  },
  {
    title: "Pre Wedding",
    description: "Romantic pre-wedding shoots at stunning locations. Tell your love story through creative concepts and breathtaking imagery.",
    image: "rotating-pre-wedding", // Special identifier for rotating images
    link: "/pre-wedding"
  },
  {
    title: "Portraits",
    description: "Professional portrait sessions that reveal your personality and essence. From corporate headshots to artistic portraits.",
    image: "rotating-portraits", // Special identifier for rotating images
    link: "/portraits"
  },
  {
    title: "Candid Wedding",
    description: "Natural, unposed moments captured with artistic flair. We become invisible observers, documenting genuine emotions and spontaneous joy.",
    image: "rotating-candid-wedding", // Special identifier for rotating images
    link: "/candid-wedding"
  },
  {
    title: "Traditional Wedding",
    description: "Classic wedding photography that captures all the traditional moments and rituals with timeless elegance and cultural authenticity.",
    image: traditionalWedding,
    link: "/traditional-wedding"
  },
  {
    title: "Candid Video",
    description: "Storytelling through motion. Cinematic videography that captures the emotions, laughter, and tears in beautiful moving pictures.",
    image: candidVideo,
    link: "/candid-video"
  },
  {
    title: "Events",
    description: "From corporate gatherings to milestone celebrations, we capture the essence of your special events with professional precision.",
    image: events,
    link: "/events"
  },
  {
    title: "Birthday Shoot",
    description: "Capture the joy and excitement of milestone birthdays with creative concepts and memorable photography.",
    image: birthdayShoot,
    link: "/birthday-shoot"
  },
  {
    title: "Fashion Shoot",
    description: "Artistic and commercial fashion photography that showcases style, creativity, and visual storytelling.",
    image: fashionShoot,
    link: "/fashion-shoot"
  },
  {
    title: "Product Shoot",
    description: "High-quality product photography for e-commerce, catalogs, and marketing materials with perfect lighting and composition.",
    image: productShoot,
    link: "/product-shoot"
  }
];

const Services = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-body text-sm text-primary tracking-wider uppercase mb-4 block animate-fade-up">
              What We Offer
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mb-6 animate-fade-up delay-100">
              Our Services
            </h1>
            <p className="font-body text-muted-foreground animate-fade-up delay-200">
              From intimate portraits to grand celebrations, we offer a comprehensive range of photography and videography services tailored to capture your most precious moments.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 animate-fade-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => window.location.href = service.link}
              >
                <div className="aspect-video bg-muted overflow-hidden">
                  {service.image === "rotating-baby-shoot" && (
                    <div className="w-full h-full">
                      <RotatingBabyShootImage />
                    </div>
                  )}
                  {service.image === "rotating-maternity" && (
                    <div className="w-full h-full">
                      <RotatingMaternityImage />
                    </div>
                  )}
                  {service.image === "rotating-engagement" && (
                    <div className="w-full h-full">
                      <RotatingEngagementImage />
                    </div>
                  )}
                  {service.image === "rotating-pre-wedding" && (
                    <div className="w-full h-full">
                      <RotatingPreWeddingImage />
                    </div>
                  )}
                  {service.image === "rotating-portraits" && (
                    <div className="w-full h-full">
                      <RotatingPortraitsImage />
                    </div>
                  )}
                  {service.image === "rotating-candid-wedding" && (
                    <div className="w-full h-full">
                      <RotatingCandidWeddingImage />
                    </div>
                  )}
                  {(typeof service.image === 'string' && !service.image.startsWith('rotating-')) && (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button variant="ghost" size="sm" className="group-hover:text-primary">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <SectionHeading 
              title="Ready to Book?" 
              subtitle="Let's capture your special moments together"
            />
            <p className="font-body text-muted-foreground text-lg mb-8">
              Have questions about our services or ready to schedule your session? Get in touch with us today to discuss your photography needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" asChild>
                <a href="/contact">Contact Us</a>
              </Button>
              <Button size="xl" variant="outline" asChild>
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

export default Services;