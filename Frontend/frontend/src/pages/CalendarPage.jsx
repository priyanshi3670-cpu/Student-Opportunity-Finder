import { useState } from 'react';
import CalendarWidget from '../components/calendar/CalendarWidget';
import CalendarSidebar from '../components/calendar/CalendarSidebar';
import EventModal from '../components/calendar/EventModal';
import AddEventModal from '../components/calendar/AddEventModal';
import { mockOpportunities } from '../data/mockOpportunities';

const CalendarPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filters, setFilters] = useState(['Internship', 'Scholarship', 'Hackathon', 'Fellowship']);

  // Handle custom event additions 
  const handleAddEvent = (formData) => {
    // In a real app, this would post to an API
    console.log("Adding event:", formData);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6 pb-6">
      <div className="flex-1 glass-strong rounded-3xl p-6 overflow-hidden flex flex-col shadow-2xl shadow-black/50 border border-white/5">
        <h1 className="text-3xl font-extrabold text-white mb-6">Opportunity Calendar</h1>
        <div className="flex-1 min-h-0 relative">
          <CalendarWidget 
            onEventClick={(event) => setSelectedEvent(event)} 
            activeFilters={filters}
          />
        </div>
      </div>
      
      <div className="w-full lg:w-80 shrink-0 h-full overflow-y-auto custom-scrollbar pr-2">
        <CalendarSidebar 
          onAddEvent={() => setIsAddModalOpen(true)}
          filters={filters}
          setFilters={setFilters}
        />
      </div>

      <EventModal 
        isOpen={!!selectedEvent} 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />

      <AddEventModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddEvent}
      />
    </div>
  );
};

export default CalendarPage;
