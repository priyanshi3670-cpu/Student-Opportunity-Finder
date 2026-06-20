import { useState, useEffect } from 'react';
import CreatePost from './CreatePost';
import PostCard from './PostCard';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const CommunityFeed = ({ activeCategory, activeFilter }) => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/community');
      
      const mappedPosts = response.data.map(p => {
        const lines = p.content.split('\n\n');
        const title = lines[0] || 'Community Post';
        const content = lines.slice(1).join('\n\n') || p.content;

        return {
          id: p.id,
          author: p.user ? p.user.name : 'Anonymous Student',
          role: p.user && p.user.role ? (p.user.role.charAt(0).toUpperCase() + p.user.role.slice(1)) : 'Student',
          time: new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          title: title.substring(0, 100),
          content: content,
          tags: ['General', 'Q&A'],
          likes: p.likes_count || 0,
          comments: []
        };
      });

      setPosts(mappedPosts);
    } catch (err) {
      console.error("Error fetching community posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (newPostData) => {
    try {
      const mergedContent = (newPostData.title ? `${newPostData.title}\n\n` : '') + newPostData.content;
      await api.post('/community', { content: mergedContent });
      fetchPosts();
    } catch (err) {
      console.error("Error creating post:", err);
      alert(err.response?.data?.message || "Failed to submit post to community.");
    }
  };

  // Filter posts based on category
  const filteredPosts = posts.filter(post => {
    if (activeCategory === 'All') return true;
    return post.tags.some(tag => tag.toLowerCase() === activeCategory.toLowerCase() || 
           (activeCategory === 'Internships' && tag.includes('Internships')));
  });

  return (
    <div className="space-y-6">
      <CreatePost onPost={handleCreatePost} />
      
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-20 text-dark-400">Loading discussion feed...</div>
        ) : (
          filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        )}

        {!loading && filteredPosts.length === 0 && (
          <div className="glass-strong rounded-3xl p-12 text-center border border-white/5">
            <h3 className="text-xl font-bold text-white mb-2">No posts found</h3>
            <p className="text-dark-400">Be the first to start a discussion in this category!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityFeed;
