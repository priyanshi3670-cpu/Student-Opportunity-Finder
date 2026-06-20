import { Droppable } from '@hello-pangea/dnd';
import KanbanCard from './KanbanCard';

const KanbanColumn = ({ columnId, title, items }) => {
  // Map column ID to specific accent colors for headers
  const getHeaderColor = (id) => {
    switch (id) {
      case 'applied': return 'text-blue-400 border-blue-400/30 bg-blue-500/10';
      case 'review': return 'text-amber-400 border-amber-400/30 bg-amber-500/10';
      case 'interview': return 'text-purple-400 border-purple-400/30 bg-purple-500/10';
      case 'accepted': return 'text-emerald-400 border-emerald-400/30 bg-emerald-500/10';
      case 'rejected': return 'text-rose-400 border-rose-400/30 bg-rose-500/10';
      default: return 'text-dark-300 border-white/10 bg-white/5';
    }
  };

  return (
    <div className="flex flex-col w-80 min-w-[320px] shrink-0 bg-dark-950/40 border border-white/5 rounded-2xl overflow-hidden glass">
      
      {/* Column Header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-dark-900/50">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-white tracking-wide">{title}</h3>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${getHeaderColor(columnId)}`}>
            {items.length}
          </span>
        </div>
      </div>

      {/* Droppable Area */}
      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 p-3 min-h-[150px] transition-colors duration-200 overflow-y-auto ${snapshot.isDraggingOver ? 'bg-white/[0.02]' : ''}`}
          >
            {items.map((item, index) => (
              <KanbanCard key={item.id} item={item} index={index} />
            ))}
            
            {/* Empty State placeholder if the column has no items */}
            {items.length === 0 && !snapshot.isDraggingOver && (
              <div className="h-full min-h-[100px] flex items-center justify-center border-2 border-dashed border-white/5 rounded-xl text-center p-4">
                <span className="text-sm font-medium text-dark-500">
                  Drop here
                </span>
              </div>
            )}
            
            {provided.placeholder}
          </div>
        )}
      </Droppable>

    </div>
  );
};

export default KanbanColumn;
