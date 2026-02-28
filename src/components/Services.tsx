import { TrendingUp, GraduationCap, Settings, Code } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    services: [
      'SEO, Social Media Management, Paid Ads',
      'Email Marketing, Campaign Strategy',
      'Restaurant & Corporate Marketing'
    ],
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
  },
  {
    icon: GraduationCap,
    title: 'IT Training',
    services: [
      'Digital Marketing Training',
      'Microsoft Office: Excel, Word, PowerPoint',
      'Data Analytics & Power BI',
      'Project Management: Microsoft Project, Oracle Primavera'
    ],
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
  {
    icon: Settings,
    title: 'IT Support & Consulting',
    services: [
      'Network & Office IT Setup',
      'POS & Server Support',
      'IT Infrastructure Consulting',
      'Digital Transformation Guidance'
    ],
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20',
  },
  {
    icon: Code,
    title: 'Web Development',
    services: [
      'Corporate & Restaurant Websites',
      'Landing Pages & Booking Systems',
      'SEO-Optimized Web Design',
      'UI/UX Design & Analytics Integration'
    ],
    color: 'from-slate-600 to-slate-800',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/20',
  }
];

export default function Services() {
  const handleContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Services & Expertise
            </h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`group bg-white rounded-2xl p-8 border-2 ${service.borderColor} hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} ${service.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h3>

                  <ul className="space-y-3 mb-6">
                    {service.services.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-700">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${service.color} mt-2 flex-shrink-0`}></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={handleContact}
                    className={`w-full bg-gradient-to-r ${service.color} text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105`}
                  >
                    Get Started
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
