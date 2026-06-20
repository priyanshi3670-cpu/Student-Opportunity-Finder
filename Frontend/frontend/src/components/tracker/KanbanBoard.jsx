import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';

const KanbanBoard = ({ columns, onDragEnd }) => {
  return (
    <div className="w-full overflow-x-auto pb-6 custom-scrollbar">
      <div className="min-w-max flex items-start gap-6 px-1">
        <DragDropContext onDragEnd={onDragEnd}>
          {Object.entries(columns).map(([columnId, column]) => (
            <KanbanColumn
              key={columnId}
              columnId={columnId}
              title={column.title}
              items={column.items}
            />
          ))}
        </DragDropContext>
      </div>
    </div>
  );
};

export default KanbanBoard;
