import { useState } from "react";
import { Star, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

interface Testimonial {
  id: number;
  name: string;
  role?: string;
  review: string;
  rating: number;
  date: string;
  photos?: number;
  reviews?: number;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Ramya K",
    review: "Very dedicated to his photography. Surely you can get beautiful clicks!! Here are some of the clicks by Guru...",
    rating: 5,
    date: "5 years ago",
    photos: 3
  },
  {
    id: 2,
    name: "Sheetal K",
    review: "Absolutely loved the team's work. Thanks for taking beautiful photographs of the best day of our life. Photographers were very passionate, friendly and throughout the session we had...",
    rating: 5,
    date: "3 years ago",
    reviews: 8,
    photos: 4
  },
  {
    id: 3,
    name: "Shrikant Shiralkar",
    review: "GuruPrasad is a talented photographer, Look no further! His team is extremely professional - prompt with responses, creative, and well trained to capture the candid photos. They made sure we got all the shots in and captured all our moments...",
    rating: 5,
    date: "5 years ago",
    reviews: 13,
    photos: 8
  },
  {
    id: 4,
    name: "Sumukh C",
    review: "Let me be very honest, if you wanna feel the ease during your functions we can highly rely on Guru and his team for their tremendous effort throughout the events they cover. Such a wonderful person to work with.",
    rating: 5,
    date: "2 years ago",
    reviews: 18,
    photos: 8
  },
  {
    id: 5,
    name: "Hrishikesh Adiga",
    review: "Great photographer to work with. Was energetic, engaging, and a lot of fun! Has an amazing eye and is so easy to work with. Don't pass up the chance to work with him!",
    rating: 5,
    date: "3 years ago",
    reviews: 8,
    photos: 16
  },
  {
    id: 6,
    name: "Anil Kumar",
    review: "Guru's photography skill is amazing and worth full for the money. Have been clicked for pre wedding and wedding pics. His dedication and passion for clicks is outstanding. Ppl should get experienced for his work. Go for his photograph!",
    rating: 5,
    date: "5 years ago",
    reviews: 5,
    photos: 2
  },
  {
    id: 7,
    name: "Shruthi Sharma",
    review: "Guru is extremely talented and hardworking. Super creative and captures the beautiful moments of your life with passion. Highly recommend Guru's photography.",
    rating: 5,
    date: "5 years ago",
    reviews: 1
  },
  {
    id: 8,
    name: "Chethan Venkobachar",
    review: "Guru has Excellent photography skills and he has a good dedicated team too. I strongly recommend!",
    rating: 5,
    date: "5 years ago",
    reviews: 6,
    photos: 1
  },
  {
    id: 9,
    name: "Deepa Chinchali",
    review: "Wonderful photography skills, good response and best team work also. And all the best Guru",
    rating: 5,
    date: "3 years ago",
    reviews: 2,
    photos: 2
  },
  {
    id: 10,
    name: "Megha Biradar",
    review: "Absolutely THE BEST photographer around! Would highly recommend him to family, friends and business associates...",
    rating: 5,
    date: "3 years ago",
    reviews: 3
  },
  {
    id: 11,
    name: "Keerthana Narayan",
    review: "Quality of service is amazing and they capture the best moments very creatively.",
    rating: 5,
    date: "2 years ago",
    reviews: 4
  },
  {
    id: 12,
    name: "Nive Ammu",
    review: "Awesome Photos and keep a memories life long... Tnq na...",
    rating: 5,
    date: "5 years ago",
    reviews: 7
  },
  {
    id: 13,
    name: "Roopa Narayan",
    review: "Very creative in mixing the photos and designing the album.",
    rating: 5,
    date: "5 years ago",
    reviews: 1
  },
  {
    id: 14,
    name: "Sreevasa Rao",
    review: "The best photographer ever. Awesome bro",
    rating: 5,
    date: "5 years ago",
    reviews: 21,
    photos: 16
  },
  {
    id: 15,
    name: "Shrinidhi Shiralkar",
    review: "Guruprasad photography is very unique.",
    rating: 5,
    date: "3 years ago",
    reviews: 12
  },
  {
    id: 16,
    name: "Reddy Prasad",
    review: "Excellent response, good behaviour and excellent skills in his profession.",
    rating: 5,
    date: "5 years ago",
    reviews: 61,
    photos: 46
  },
  {
    id: 17,
    name: "Shreya Makam",
    review: "Best photography, worth the price",
    rating: 5,
    date: "5 years ago",
    reviews: 2
  },
  {
    id: 18,
    name: "HS Shyamachar",
    review: "Good work",
    rating: 5,
    date: "4 years ago",
    reviews: 21,
    photos: 15
  },
  {
    id: 19,
    name: "Vaishnavi SL Vaishu",
    review: "Awesome pics by guru",
    rating: 5,
    date: "5 years ago",
    reviews: 4
  },
  {
    id: 20,
    name: "Rajesh Pachigiri",
    review: "Good photography and team",
    rating: 5,
    date: "5 years ago",
    reviews: 17,
    photos: 19
  },
  {
    id: 21,
    name: "Abhilash S",
    review: "Amazing photography. Positive...",
    rating: 5,
    date: "3 years ago",
    reviews: 7
  },
  {
    id: 22,
    name: "Raju T",
    review: "Raju Lighting - Let the page be professional and attractive",
    rating: 5,
    date: "2 years ago",
    reviews: 14,
    photos: 19
  }
];

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-body text-lg font-semibold text-foreground">{testimonial.name}</h3>
          {testimonial.role && (
            <p className="font-body text-sm text-muted-foreground">{testimonial.role}</p>
          )}
          {(testimonial.reviews || testimonial.photos) && (
            <div className="flex items-center gap-2 mt-1">
              {testimonial.reviews && (
                <span className="font-body text-xs text-muted-foreground">
                  {testimonial.reviews} reviews
                </span>
              )}
              {testimonial.photos && testimonial.reviews && (
                <span className="text-muted-foreground">•</span>
              )}
              {testimonial.photos && (
                <span className="font-body text-xs text-muted-foreground">
                  {testimonial.photos} photos
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} 
            />
          ))}
        </div>
      </div>
      
      <div className="relative">
        <Quote className="w-6 h-6 text-primary/20 absolute -top-2 -left-2" />
        <p className="font-body text-muted-foreground pl-4 relative">
          {testimonial.review}
        </p>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="font-body text-xs text-muted-foreground">
          {testimonial.date}
        </span>
        <span className="font-body text-xs text-primary font-medium">
          GURU PRASAD PHOTOGRAPHY
        </span>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const [visibleTestimonials, setVisibleTestimonials] = useState(6);
  
  const loadMore = () => {
    setVisibleTestimonials(prev => prev + 6);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Client Testimonials" 
            subtitle="What our valued clients have to say about their experience with us" 
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {testimonialsData.slice(0, visibleTestimonials).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          
          {visibleTestimonials < testimonialsData.length && (
            <div className="text-center mt-12">
              <button 
                onClick={loadMore}
                className="font-body px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300 font-medium"
              >
                Load More Reviews
              </button>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Testimonials;