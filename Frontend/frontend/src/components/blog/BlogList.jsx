import { useState, useEffect } from 'react';
import BlogCard from './BlogCard';
import api from '../../services/api';

const mapBlogToCard = (b) => ({
  id: b.id.toString(),
  title: b.title,
  description: b.content.substring(0, 150) + '...',
  author: b.author ? b.author.name : 'Admin',
  date: new Date(b.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: '5 min read',
  tags: [b.category || 'Career'],
  category: b.category || 'Career',
  image: b.image_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
});

const BlogList = ({ activeCategory, searchQuery }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await api.get('/blogs');
        const mapped = response.data.map(mapBlogToCard);
        setBlogs(mapped);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Filter logic
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = activeCategory === 'All' || blog.category === activeCategory || (blog.tags && blog.tags.includes(activeCategory));
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Latest Articles</h2>
        <span className="text-sm text-dark-400">{filteredBlogs.length} results</span>
      </div>
      
      {loading ? (
        <div className="text-center py-20 text-dark-400">Loading resources...</div>
      ) : filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBlogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="glass-strong rounded-3xl p-12 text-center border border-white/5 mt-4">
          <h3 className="text-xl font-bold text-white mb-2">No articles found</h3>
          <p className="text-dark-400">Try adjusting your category filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default BlogList;
