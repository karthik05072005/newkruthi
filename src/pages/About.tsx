import { Star, Camera, Heart, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const About = () => {
  // Stats data
  const stats = [
    { icon: Camera, value: "500+", label: "Projects Completed" },
    { icon: Heart, value: "500+", label: "Happy Clients" },
    { icon: Award, value: "5+", label: "Years Experience" },
    { icon: Users, value: "25+", label: "Team Members" }
  ];

  // Team members data
  const teamMembers = [
    {
      name: "Guru Prasad",
      role: "Founder & Lead Photographer",
      bio: "Award-winning photographer with over 8 years of experience in wedding and portrait photography. His artistic vision and attention to detail make every shot a masterpiece.",
      image: "/guru-prasad.jpg"
    },
    {
      name: "Ananya Sharma",
      role: "Senior Portrait Specialist",
      bio: "Expert in capturing authentic emotions and creating stunning portrait compositions. Specializes in pre-wedding and engagement photography.",
      image: "/ananya-sharma.jpg"
    },
    {
      name: "Rajesh Kumar",
      role: "Videographer & Editor",
      bio: "Brings stories to life through cinematic videography and artistic editing. Creates emotional narratives that couples treasure forever.",
      image: "/rajesh-kumar.jpg"
    },
    {
      name: "Priya Nair",
      role: "Creative Director",
      bio: "Visionary behind our creative concepts and themed shoots. Ensures every project reflects our commitment to excellence and artistic innovation.",
      image: "/priya-nair.jpg"
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="font-body text-sm text-primary tracking-wider uppercase mb-4 block animate-fade-up">
              About Our Journey
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mb-6 animate-fade-up delay-100">
              About KRUTHI KAPTURES
            </h1>
            <p className="font-body text-muted-foreground animate-fade-up delay-200">
              From passionate beginnings to industry recognition, discover the story behind our award-winning photography services.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading 
                title="Our Story" 
                subtitle="How it all began with a dream and a camera"
              />
              <div className="space-y-6">
                <p className="font-body text-lg text-muted-foreground leading-relaxed">
                  KRUTHI KAPTURES was born in 2016 from the creative vision of <span className="text-foreground font-semibold">Guru Prasad</span>, an engineering graduate who discovered that his true calling wasn't in algorithms and code, but in capturing the poetry of human emotions through his lens.
                </p>
                <p className="font-body text-lg text-muted-foreground leading-relaxed">
                  What started as weekend shoots for friends' weddings quickly evolved into a passion project that couldn't be contained. Guru's unique ability to see stories in stolen glances and find art in candid moments set KRUTHI KAPTURES apart from the very beginning.
                </p>
                <p className="font-body text-lg text-muted-foreground leading-relaxed">
                  Today, KRUTHI KAPTURES is renowned for its <span className="text-primary font-semibold">cinematic storytelling</span>, <span className="text-primary font-semibold">artistic editing</span>, and <span className="text-primary font-semibold">premium-quality photography services</span>. With every click, we don't just take photographs – we capture emotions, preserve memories, and create timeless art.
                </p>
              </div>
              <Button size="lg" asChild className="mt-8">
                <a href="/contact">Start Your Journey</a>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square bg-muted rounded-2xl overflow-hidden">
                <img 
                  src="/about-hero.jpg" 
                  alt="KRUTHI KAPTURES Studio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-1/2 h-1/2 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-1/2 h-1/2 bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-3xl font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Meet Our Team" 
            subtitle="Passionate professionals dedicated to capturing your story"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="group text-center animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square bg-muted rounded-full overflow-hidden mx-auto mb-4 w-48 h-48">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
                <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Our Values" 
            subtitle="The principles that guide our craft and service"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 animate-fade-up">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Passion</h3>
              <p className="text-muted-foreground">
                We pour our hearts into every frame, driven by an unwavering passion for the art of photography and storytelling.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 animate-fade-up" style={{ animationDelay: "100ms" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for perfection in every detail, delivering work that exceeds expectations and sets industry standards.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 animate-fade-up" style={{ animationDelay: "200ms" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Integrity</h3>
              <p className="text-muted-foreground">
                We believe in honest relationships, transparent pricing, and delivering on every promise we make to our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-4 animate-fade-up">
              Ready to Work With Us?
            </h2>
            <p className="text-white/90 mb-8 animate-fade-up delay-100 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trusted us with their most precious moments. Let's create something beautiful together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-200">
              <Button size="xl" variant="secondary" asChild>
                <a href="/contact">Book a Consultation</a>
              </Button>
              <Button size="xl" variant="ghost" asChild>
                <a href="/portfolio">View Portfolio</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;