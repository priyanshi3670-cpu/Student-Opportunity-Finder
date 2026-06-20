import { motion } from 'framer-motion';
import { FiBookOpen, FiGithub, FiTwitter, FiLinkedin, FiInstagram, FiMail, FiHeart } from 'react-icons/fi';

const footerLinks = {
  Platform: [
    { name: 'About Us', href: '#' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#' },
    { name: 'Blog', href: '#' },
  ],
  Opportunities: [
    { name: 'Internships', href: '#categories' },
    { name: 'Scholarships', href: '#categories' },
    { name: 'Hackathons', href: '#categories' },
    { name: 'Competitions', href: '#categories' },
    { name: 'Research Programs', href: '#categories' },
  ],
  Support: [
    { name: 'Help Center', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
  Community: [
    { name: 'Student Forum', href: '#' },
    { name: 'Success Stories', href: '#' },
    { name: 'Campus Ambassadors', href: '#' },
    { name: 'Partner With Us', href: '#' },
    { name: 'Submit Opportunity', href: '#' },
  ],
};

const socialLinks = [
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiGithub, href: '#', label: 'GitHub' },
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiMail, href: '#', label: 'Email' },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 mb-4 lg:mb-0">
            <motion.a
              href="#home"
              className="flex items-center gap-2 mb-4 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <FiBookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Student<span className="gradient-text">Opp</span>
              </span>
            </motion.a>
            <p className="text-sm text-dark-400 leading-relaxed mb-6 max-w-xs">
              Your one-stop platform to discover internships, scholarships, hackathons, and career opportunities.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-dark-400 hover:text-primary-400 transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © 2026 Student Opportunity Platform. All rights reserved.
          </p>
          <p className="text-sm text-dark-500 flex items-center gap-1">
            Made with <FiHeart className="w-3.5 h-3.5 text-rose-500" /> for students everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
