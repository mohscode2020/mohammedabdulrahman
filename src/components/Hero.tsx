import { useState, useEffect } from 'react';
import { MessageCircle, Calendar, Download, TrendingUp, GraduationCap, Settings, Code, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: TrendingUp,
    title: 'Digital Marketing',
    services: [
      'SEO, Social Media Management, Paid Ads',
      'Email Marketing, Campaign Strategy',
      'Restaurant & Corporate Marketing'
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    image: 'https://images.pexels.com/photos/1181681/pexels-photo-1181681.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: GraduationCap,
    title: 'IT Training',
    services: [
      'Digital Marketing Training',
      'Microsoft Office: Excel, Word, PowerPoint',
      'Data Analytics & Power BI',
      'Project Management: Microsoft Project, Oracle Primavera'
    ],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Settings,
    title: 'IT Support & Consulting',
    services: [
      'Network & Office IT Setup',
      'POS & Server Support',
      'IT Infrastructure Consulting',
      'Digital Transformation Guidance'
    ],
    color: 'from-orange-500 to-amber-500',
  },
  {
    image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Code,
    title: 'Web Development',
    services: [
      'Corporate & Restaurant Websites',
      'Landing Pages & Booking Systems',
      'SEO-Optimized Web Design',
      'UI/UX Design & Analytics Integration'
    ],
    color: 'from-slate-600 to-slate-800',
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleWhatsApp = () => {
    window.open('https://wa.me/971561026830', '_blank');
  };

  const handleBookSession = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTItMnYyaDJ2LTJoLTJ6bTItMnYyaDJ2LTJoLTJ6bTItMnYyaDJ2LTJoLTJ6bTItMnYyaDJ2LTJoLTJ6bS0yMCAydjJoMnYtMmgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Mohammed Abdul-Rahman
                </h1>
                <div className="h-1 w-24 bg-cyan-500"></div>
              </div>

              <h2 className="text-2xl lg:text-3xl font-light text-cyan-400">
                Digital Marketing | IT Training | IT Support | Web Development
              </h2>

              <p className="text-lg text-slate-300 leading-relaxed">
                Helping businesses grow and professionals succeed through innovative marketing strategies, IT solutions, and practical training.
              </p>

              <p className="text-base text-slate-400 leading-relaxed">
                Currently managing the website and social media presence for Reef & Beef Steakhouse & Seafood across Dubai, Köln, and Düsseldorf, while delivering corporate and personal training. Over 15+ years of experience in Digital Marketing, IT Consulting, Web Development, and Corporate Training.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={handleWhatsApp}
                  className="group flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </button>

                <button
                  onClick={handleBookSession}
                  className="group flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Calendar className="w-5 h-5" />
                  Book a Session
                </button>

                <button className="group flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  <Download className="w-5 h-5" />
                  Download CV
                </button>
              </div>

              <div className="flex items-center gap-4 pt-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Available 24/7</span>
                </div>
                <span>|</span>
                <span>📍 Dubai, UAE</span>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-[350px]">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/70 to-slate-900/40"></div>
                      <div className="absolute inset-0 flex items-end">
                        <div className="px-8 py-8 w-full">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${slide.color} flex items-center justify-center mb-4 shadow-lg`}>
                            {(() => {
                              const Icon = slide.icon;
                              return <Icon className="w-7 h-7 text-white" />;
                            })()}
                          </div>
                          <h3 className="text-3xl font-bold text-white mb-3 drop-shadow-lg">
                            {slide.title}
                          </h3>
                          <ul className="space-y-2 text-slate-100">
                            {slide.services.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${slide.color} mt-2 flex-shrink-0 shadow-sm`}></span>
                                <span className="text-sm drop-shadow">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`transition-all duration-300 rounded-full ${
                        index === currentSlide
                          ? 'w-8 h-2 bg-white'
                          : 'w-2 h-2 bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-slate-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
