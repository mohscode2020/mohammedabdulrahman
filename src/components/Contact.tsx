import { MessageCircle, MapPin, Mail, Phone, Clock, Calendar } from 'lucide-react';

export default function Contact() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/971561026830', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+971561026830';
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Let's Connect
            </h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto mb-6"></div>
            <p className="text-xl text-slate-300">
              Available 24/7 to discuss your project or training needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-600 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
                    <p className="text-slate-300 mb-4">Get instant response via WhatsApp</p>
                    <button
                      onClick={handleWhatsApp}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                    >
                      Chat Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-cyan-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Phone</h3>
                    <p className="text-slate-300 mb-2">+971 56 102 6830</p>
                    <button
                      onClick={handleCall}
                      className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
                    >
                      Call Now →
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                    <p className="text-slate-300">
                      Al Barsha, Near Mall of the Emirates (MOE)<br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6" />
                  <h3 className="text-xl font-bold">Availability</h3>
                </div>
                <p className="text-lg mb-6">
                  We're available 24/7 to respond to your inquiries and schedule consultations at your convenience.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="font-semibold">Available Now</span>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-cyan-400" />
                  <h3 className="text-xl font-bold">Book a Session</h3>
                </div>
                <p className="text-slate-300 mb-6">
                  Schedule a free consultation to discuss your digital marketing, IT training, or development needs.
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Schedule Consultation
                </button>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <Mail className="w-6 h-6 text-cyan-400" />
                  <h3 className="text-xl font-bold">Email</h3>
                </div>
                <p className="text-slate-300">
                  For detailed inquiries, send us an email and we'll get back to you within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
