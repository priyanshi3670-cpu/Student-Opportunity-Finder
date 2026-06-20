import { useState, useMemo } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { mockOpportunities } from '../../data/mockOpportunities';

// Import our custom overrides (we will create this CSS file next)
import './calendar-overrides.css';

import enUS from 'date-fns/locale/en-US';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

// Map mockOpportunities to calendar events
const generateEvents = () => {
  return mockOpportunities.map(opp => {
    // Adding time to deadline to make them distinct on week/day views (e.g., 11:59 PM)
    const end = new Date(opp.deadline);
    end.setHours(23, 59, 0); 
    
    // Start date we'll mock as 2 days before the deadline for visual blocks, 
    // or just make it an allDay event if it's just a deadline.
    const start = new Date(opp.deadline);
    start.setHours(9, 0, 0);

    return {
      id: opp.id,
      title: `${opp.title} (${opp.organization})`,
      start,
      end,
      allDay: false, // Set to true if you don't want specific times
      resource: opp, // Storing full object for modal details
    };
  });
};

const CalendarWidget = ({ onEventClick, activeFilters = [] }) => {
  // Filter events based on active category filters
  const events = useMemo(() => {
    return generateEvents().filter(e => activeFilters.includes(e.resource.category));
  }, [activeFilters]);

  // Custom Event styling based on category
  const eventStyleGetter = (event) => {
    const category = event.resource?.category;
    let backgroundColor = '';
    let borderColor = '';
    
    // Tailwind specific hex colors to match our theme
    switch (category) {
      case 'Internship':
        backgroundColor = 'rgba(59, 130, 246, 0.2)'; // blue-500/20
        borderColor = 'rgba(59, 130, 246, 0.5)'; // blue-500/50
        break;
      case 'Scholarship':
        backgroundColor = 'rgba(16, 185, 129, 0.2)'; // emerald-500/20
        borderColor = 'rgba(16, 185, 129, 0.5)'; // emerald-500/50
        break;
      case 'Hackathon':
        backgroundColor = 'rgba(139, 92, 246, 0.2)'; // violet-500/20
        borderColor = 'rgba(139, 92, 246, 0.5)'; // violet-500/50
        break;
      case 'Fellowship':
        backgroundColor = 'rgba(245, 158, 11, 0.2)'; // amber-500/20
        borderColor = 'rgba(245, 158, 11, 0.5)'; // amber-500/50
        break;
      default:
        backgroundColor = 'rgba(99, 102, 241, 0.2)'; // indigo-500/20
        borderColor = 'rgba(99, 102, 241, 0.5)'; // indigo-500/50
    }

    return {
      style: {
        backgroundColor,
        borderColor,
        color: '#fff',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: '8px',
        display: 'block',
        padding: '2px 6px',
        fontSize: '0.75rem',
        fontWeight: '600',
        backdropFilter: 'blur(8px)',
      }
    };
  };

  return (
    <div className="w-full h-full min-h-[600px] flex flex-col calendar-glass-container">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ flex: 1 }}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={(event) => onEventClick && onEventClick(event.resource)}
        views={['month', 'week', 'day']}
        defaultView="month"
        // Starting view date somewhere around our mock events (March 2026)
        defaultDate={new Date(2026, 2, 15)} 
        popup
        tooltipAccessor={(e) => `${e.title}\nDeadline: ${e.start.toLocaleDateString()}`}
      />
    </div>
  );
};

export default CalendarWidget;
