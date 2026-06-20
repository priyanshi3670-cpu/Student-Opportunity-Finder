import { Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { FiClock, FiMoreVertical, FiExternalLink, FiBriefcase, FiTrash2, FiEdit2 } from 'react-icons/fi';
import { useState } from 'react';

const KanbanCard = ({ item, index }) => {
  const [showMenu, setShowMenu] = useState(false);

  // Helper for tag colors based on content
  const getTagColor = (tag) => {
    const t = tag.toLowerCase();
    if (t.includes('intern')) return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    if (t.includes('scholar')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (t.includes('hack')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    return 'bg-dark-700 text-dark-300 border-white/5';
  };

  // Status mapping for the small dot indicator
  const statusColors = {
    'Applied': 'bg-blue-400',
    'Under Review': 'bg-amber-400',
    'Interview': 'bg-purple-400',
    'Accepted': 'bg-emerald-400',
    'Rejected': 'bg-rose-400'
  };

  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`relative group bg-dark-900 border ${snapshot.isDragging ? 'border-primary-500 shadow-xl shadow-primary-500/20 scale-105 z-50' : 'border-white/10 hover:border-white/20'} rounded-2xl p-4 transition-all duration-200 cursor-grab active:cursor-grabbing mb-3 block`}
          style={{ ...provided.draggableProps.style }}
        >
          {/* Header Row */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${statusColors[item.status] || 'bg-dark-500'} shadow-[0_0_8px_currentColor]`} />
              <span className="text-xs font-medium text-dark-300 uppercase tracking-wider">{item.organization}</span>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="text-dark-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
              >
                <FiMoreVertical className="w-4 h-4" />
              </button>

              {/* Action Dropdown */}
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 w-32 bg-dark-950 border border-white/10 rounded-xl shadow-xl overflow-hidden z-20">
                  <button className="w-full text-left px-4 py-2 text-xs font-medium text-dark-200 hover:bg-white/5 flex items-center gap-2">
                    <FiExternalLink className="w-3.5 h-3.5" /> Details
                  </button>
                  <button className="w-full text-left px-4 py-2 text-xs font-medium text-dark-200 hover:bg-white/5 flex items-center gap-2">
                    <FiEdit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <div className="h-px bg-white/5" />
                  <button className="w-full text-left px-4 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 flex items-center gap-2">
                    <FiTrash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Title */}
          <h4 className="font-bold text-white text-base leading-snug mb-3 pr-4">
            {item.title}
          </h4>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.map(tag => (
                <span 
                  key={tag}
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${getTagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer Info */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-dark-400">
            <div className="flex items-center gap-1.5" title="Applied Date">
              <FiBriefcase className="w-3.5 h-3.5" />
              {item.appliedDate}
            </div>
            {item.deadline && (
              <div className="flex items-center gap-1.5 text-amber-500/80" title="Deadline">
                <FiClock className="w-3.5 h-3.5" />
                {item.deadline}
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default KanbanCard;
