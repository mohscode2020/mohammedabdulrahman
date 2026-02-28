import { Award, Users, TrendingUp, Target } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '500+', label: 'Clients Trained' },
  { icon: TrendingUp, value: '100+', label: 'Projects Completed' },
  { icon: Target, value: '98%', label: 'Client Satisfaction' }
];

const affiliations = [
  'Quadra Plus Management Institute',
  'Reef & Beef Steakhouse & Seafood',
  'Basam Group',
  'Elecset Network'
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              About Me
            </h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto mb-6"></div>
          </div>

          <div className="mb-16">
            <div className="flex flex-col lg:flex-row gap-8 items-start mb-12">
              <div className="lg:w-1/4 mx-auto lg:mx-0">
                <img
                  src="/63405256.jpg"
                  alt="Mohammed Abdul-Rahman"
                  className="w-full max-w-xs rounded-2xl shadow-xl"
                />
              </div>

              <div className="lg:w-3/4 space-y-6">
                <p className="text-lg text-slate-700 leading-relaxed">
                  I am a Dubai-based Digital Marketing Manager, IT Consultant, and Corporate Trainer with 15+ years of professional experience. I help businesses improve digital presence, optimize IT systems, and train professionals with practical, results-driven skills.
                </p>

                <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-cyan-500">
                  <h3 className="font-semibold text-slate-900 mb-3">Current Role</h3>
                  <p className="text-slate-700">
                    Teaching and consulting at Quadra Plus Management Institute, providing corporate and personal training to professionals across various industries.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-500">
                  <h3 className="font-semibold text-slate-900 mb-3">Specialization</h3>
                  <p className="text-slate-700">
                    Digital transformation, marketing strategy, IT infrastructure, and professional development training with a focus on practical, actionable outcomes.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-center text-white hover:scale-105 transition-transform duration-300 shadow-xl"
                  >
                    <Icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-300">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-10 text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Companies & Partnerships
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {affiliations.map((company, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 border border-white/10"
                >
                  <p className="font-semibold text-sm leading-relaxed">
                    {company}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
