import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiList, FiGrid } from 'react-icons/fi';
import { motion } from 'framer-motion';
import FilterSidebar from '../components/FilterSidebar';
import OpportunityList from '../components/OpportunityList';
import Pagination from '../components/Pagination';
import api from '../services/api';

const ITEMS_PER_PAGE = 6;

const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(parseInt(searchParams.get('page')) || 1);
  const [viewMode, setViewMode] = useState(searchParams.get('view') || 'grid');
  const [opportunities, setOpportunities] = useState([]);
  
  // Extract filters from URL
  const filters = useMemo(() => ({
    search: searchParams.get('search') || '',
    category: searchParams.getAll('category'),
    location: searchParams.getAll('location'),
    skills: searchParams.getAll('skills'),
    stipend: searchParams.getAll('stipend'),
    experienceLevel: searchParams.getAll('experienceLevel'),
    deadline: searchParams.get('deadline') || 'All',
    sort: searchParams.get('sort') || 'Latest'
  }), [searchParams]);

  // Wrapper for setFilters to update URL automatically
  const setFilters = (action) => {
    const newFilters = typeof action === 'function' ? action(filters) : action;
    const newParams = new URLSearchParams();
    
    if (newFilters.search) newParams.set('search', newFilters.search);
    if (newFilters.deadline && newFilters.deadline !== 'All') newParams.set('deadline', newFilters.deadline);
    if (newFilters.sort && newFilters.sort !== 'Latest') newParams.set('sort', newFilters.sort);
    
    newFilters.category?.forEach(c => newParams.append('category', c));
    newFilters.location?.forEach(l => newParams.append('location', l));
    newFilters.skills?.forEach(s => newParams.append('skills', s));
    newFilters.stipend?.forEach(s => newParams.append('stipend', s));
    newFilters.experienceLevel?.forEach(e => newParams.append('experienceLevel', e));
    
    // Preserve view mode and reset page
    if (viewMode !== 'grid') newParams.set('view', viewMode);
    
    setSearchParams(newParams);
  };

  // Sync view mode changes to URL
  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    const newParams = new URLSearchParams(searchParams);
    if (mode === 'grid') newParams.delete('view');
    else newParams.set('view', mode);
    setSearchParams(newParams);
  };

  // Sync pagination changes to URL
  const handlePageChange = (page) => {
    setCurrentPage(page);
    const newParams = new URLSearchParams(searchParams);
    if (page === 1) newParams.delete('page');
    else newParams.set('page', page.toString());
    setSearchParams(newParams);
  };

  // Fetch opportunities from the backend based on filters
  useEffect(() => {
    const fetchOpps = async () => {
      setLoading(true);
      try {
        const params = {};
        
        // Pass filter arguments to query backend
        if (filters.search) {
          params.search = filters.search;
        }
        
        if (filters.category && filters.category.length > 0) {
          // Frontend category filter items match the Backend 'type' enum values
          params.type = filters.category[0];
        }

        if (filters.location && filters.location.length > 0) {
          params.location = filters.location[0];
        }

        const response = await api.get('/opportunities', { params });
        setOpportunities(response.data);
      } catch (err) {
        console.error("Error fetching opportunities:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOpps();
  }, [filters, currentPage]);

  // Client-side filtering & sorting logic on top of fetched items
  const filteredOpportunities = useMemo(() => {
    let result = [...opportunities];

    // Client-side search fallback
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(opp => 
        opp.title.toLowerCase().includes(q) || 
        opp.organization.toLowerCase().includes(q) ||
        (opp.skills && opp.skills.some(skill => skill.toLowerCase().includes(q)))
      );
    }

    // Client-side sorting
    if (filters.sort === 'Latest') {
      result.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    } else if (filters.sort === 'Deadline Nearest') {
      result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    } else if (filters.sort === 'Popular') {
      result.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
    } else if (filters.sort === 'Best Match') {
      result.sort((a, b) => b.matchPercent - a.matchPercent);
    }

    return result;
  }, [opportunities, filters.sort, filters.search]);

  // Pagination logic
  const totalPages = Math.ceil(filteredOpportunities.length / ITEMS_PER_PAGE);
  const paginatedOpportunities = filteredOpportunities.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-dark-950 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-dark-950 to-accent-900/10 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
        {/* Page Header */}
        <div className="mb-8 lg:mb-12 relative z-10 glass-strong p-8 rounded-3xl border border-white/5 overflow-hidden">
          {/* Header BG glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/20 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[80px] pointer-events-none" />
          
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg"
          >
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Opportunities 🚀</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-dark-300 text-lg max-w-2xl font-medium"
          >
            Discover internships, scholarships, hackathons, and career opportunities curated by our platform.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar - Filters */}
          <FilterSidebar 
            filters={filters} 
            setFilters={setFilters} 
            isMobileOpen={isMobileFiltersOpen}
            setIsMobileOpen={setIsMobileFiltersOpen}
          />

          {/* Right Content Area */}
          <div className="flex-1 min-w-0">
            
            {/* Top Bar (Results count & Sort/View controls) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 glass rounded-2xl p-4">
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden p-2.5 glass rounded-xl text-white hover:bg-white/10"
                >
                  <FiFilter className="w-5 h-5" />
                </button>
                <p className="text-sm font-medium text-dark-300">
                  <span className="text-white font-bold">{filteredOpportunities.length}</span> results found
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select 
                    value={filters.sort}
                    onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                    className="appearance-none bg-dark-900/50 border border-white/10 text-white text-sm rounded-xl pl-4 pr-10 py-2.5 outline-none focus:border-primary-500/50 cursor-pointer"
                  >
                    <option>Latest</option>
                    <option>Best Match</option>
                    <option>Deadline Nearest</option>
                    <option>Popular</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* View Toggles */}
                <div className="hidden sm:flex items-center gap-1 bg-dark-900/50 p-1 rounded-xl border border-white/10">
                  <button 
                    onClick={() => handleViewModeChange('grid')}
                    className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-dark-400 hover:text-white'}`}
                  >
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleViewModeChange('list')}
                    className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-dark-400 hover:text-white'}`}
                  >
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* AI Recommendations / Trending Section */}
            {!filters.search && filters.category?.length === 0 && currentPage === 1 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" /></svg>
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Trending Opportunities</h2>
                </div>
                <OpportunityList 
                  opportunities={opportunities.filter(opp => opp.trending).slice(0, 3)} 
                  loading={loading}
                  viewMode={viewMode}
                />
                
                <div className="my-8 h-px bg-white/10 w-full" />
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight">New & Matched For You</h2>
                </div>
              </div>
            )}

            {/* Opportunities List */}
            <OpportunityList 
              opportunities={paginatedOpportunities} 
              loading={loading}
              viewMode={viewMode}
            />

            {/* Pagination controls */}
            {!loading && <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={handlePageChange}
            />}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
