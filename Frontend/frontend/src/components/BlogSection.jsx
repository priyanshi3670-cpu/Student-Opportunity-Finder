import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const blogs = [
  {
    title: 'How to write an ATS-friendly Resume in 2026',
    category: 'Career Tips',
    date: 'Mar 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Top 10 Global Hackathons You Must Attend',
    category: 'Hackathons',
    date: 'Mar 10, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Nailing Your First Technical Interview',
    category: 'Interview Prep',
    date: 'Mar 05, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800'
  }
];

const BlogSection = () => {
  return (
    <section id="blog" className="relative py-24 sm:py-32 bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Latest from the <span className="gradient-text">Blog</span>
            </h2>
            <p className="text-dark-400 text-lg max-w-xl">
              Career guides, interview preparation, and tips to stand out.
            </p>
          </motion.div>
          
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            href="#blog"
            className="text-primary-400 font-medium hover:text-white transition-colors flex items-center gap-1"
          >
            View all articles <FiArrowRight />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group glass rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-dark-950/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 text-xs font-semibold bg-dark-950/80 backdrop-blur-md text-white rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex gap-4 text-xs text-dark-400 font-medium mb-3">
                  <span>{blog.date}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <div className="flex items-center text-sm text-primary-400 font-medium group-hover:translate-x-1 transition-transform">
                  Read article <FiArrowRight className="ml-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
