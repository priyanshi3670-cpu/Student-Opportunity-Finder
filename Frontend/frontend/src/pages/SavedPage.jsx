import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';
import SavedFilterPanel from '../components/saved/SavedFilterPanel';
import SavedOpportunityCard from '../components/saved/SavedOpportunityCard';

// Comprehensive mock data including Expired (< 0) and Urgent (<= 3) deadline states
const mockSavedData = [
  {
    id: 's-1',
    title: 'Software Engineer Intern',
    organization: 'Google',
    category: 'Internship',
    location: 'Remote',
    daysLeft: 14,
    tags: ['React', 'Node.js', 'Algorithms', 'Summer']
  },
  {
    id: 's-2',
    title: 'Global Leaders Fellowship',
    organization: 'United Nations',
    category: 'Fellowship',
    location: 'New York, USA',
    daysLeft: 2, // Urgent
    tags: ['Policy', 'International', 'Fully Funded']
  },
  {
    id: 's-3',
    title: 'Winter Hackathon 2026',
    organization: 'MLH',
    category: 'Hackathon',
    location: 'Hybrid',
    daysLeft: -5, // Expired
    tags: ['Web3', 'AI', 'Prizes']
  },
  {
    id: 's-4',
    title: 'Women in Tech Scholarship',
    organization: 'Meta',
    category: 'Scholarship',
    location: 'Global',
    daysLeft: 30,
    tags: ['$10k Grant', 'Mentorship']
  },
  {
    id: 's-5',
    title: 'Frontend Developer',
    organization: 'Vercel',
    category: 'Full-Time',
    location: 'San Francisco, CA',
    daysLeft: 0, // Very Urgent (Today)
    tags: ['Next.js', 'React', 'Tailwind CSS']
  }
];

const SavedPage = () => {
  const [savedItems, setSavedItems] = useState(mockSavedData);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('latest');

  // Handle Unsaving
  const handleRemove = (id) => {
    setSavedItems(prev => prev.filter(item => item.id !== id));
  };

  // Derive filtered and sorted data
  const processedItems = useMemo(() => {
    let result = [...savedItems];

    // 1. Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.title.toLowerCase().includes(q) || 
        item.organization.toLowerCase().includes(q)
      );
    }

    // 2. Category filter
    if (categoryFilter !== 'All') {
      result = result.filter(item => item.category === categoryFilter);
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortOrder === 'latest') {
        // Mock latest based on original array index implicitly assuming they were appended recently
        return 0; 
      }
      if (sortOrder === 'nearest') {
        // Exclude expired ones from the 'nearest' top, push them to the bottom
        if (a.daysLeft < 0 && b.daysLeft >= 0) return 1;
        if (b.daysLeft < 0 && a.daysLeft >= 0) return -1;
        return a.daysLeft - b.daysLeft;
      }
      if (sortOrder === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return result;
  }, [savedItems, searchQuery, categoryFilter, sortOrder]);


  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Saved Opportunities</h1>
          <p className="text-dark-300 mt-1">Manage and track opportunities you are interested in.</p>
        </div>
        
        {/* Dynamic Filters Area */}
        <div className="pt-2">
          <SavedFilterPanel 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />
        </div>
      </div>

      {/* Main Grid or Empty State */}
      <div className="pt-4">
        {savedItems.length === 0 ? (
          // Case 1: The user un-saved literally everything
          <div className="glass rounded-[2rem] border border-white/5 p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-dark-500 mb-4">
              <FiBookmark className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No saved opportunities yet</h3>
            <p className="text-dark-400 max-w-sm">
              Start exploring the platform and bookmark your favorite internships, scholarships, and hackathons!
            </p>
          </div>
        ) : processedItems.length === 0 ? (
          // Case 2: The filter combination yielded zero results
          <div className="glass rounded-[2rem] border border-white/5 p-12 flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-bold text-white mb-2">No matching results</h3>
            <p className="text-dark-400">Try adjusting your search query or filters.</p>
            <button 
              onClick={() => { setSearchQuery(''); setCategoryFilter('All'); }}
              className="mt-6 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          // Case 3: Render Grid
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {processedItems.map(item => (
                <SavedOpportunityCard 
                  key={item.id} 
                  item={item} 
                  onRemove={handleRemove} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

    </div>
  );
};

export default SavedPage;
