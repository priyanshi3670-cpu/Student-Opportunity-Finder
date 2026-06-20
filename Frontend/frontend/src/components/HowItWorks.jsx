import { motion } from 'framer-motion';
import { FiUserPlus, FiSettings, FiCompass, FiSend } from 'react-icons/fi';

const steps = [
  {
    step: '01',
    icon: FiUserPlus,
    title: 'Create Your Account',
    description: 'Sign up in seconds with your email or university credentials. Simple and fast onboarding.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    step: '02',
    icon: FiSettings,
    title: 'Select Interests & Skills',
    description: 'Tell us about your skills, interests, and career goals so we can personalize your experience.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    step: '03',
    icon: FiCompass,
    title: 'Discover Opportunities',
    description: 'Browse AI-curated opportunities perfectly matched to your profile and preferences.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    step: '04',
    icon: FiSend,
    title: 'Apply & Track',
    description: 'Apply directly and track all your applications from a single dashboard. Stay organized.',
    color: 'from-amber-500 to-orange-500',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-950/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-accent-400 glass rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Get started in just 4 simple steps. From sign-up to landing your dream opportunity.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 via-emerald-500/20 to-amber-500/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="glass rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden">
                  {/* Hover glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                  {/* Step number */}
                  <div className="relative mb-6">
                    <span className="text-6xl font-black text-white/5 absolute -top-2 left-1/2 -translate-x-1/2">
                      {step.step}
                    </span>
                    <div className={`relative w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="relative text-lg font-bold text-white mb-3">{step.title}</h3>
                  <p className="relative text-dark-400 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow connector (mobile/tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-primary-500/30 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
