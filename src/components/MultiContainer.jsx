import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Individual task card component
function TaskCard({ id, task, isDragging }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: '12px',
    margin: '8px 0',
    backgroundColor: '#fff',
    border: '2px solid #ddd',
    borderRadius: '6px',
    cursor: 'grab',
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {task}
    </div>
  );
}

// Container for tasks
function Container({ id, title, items, color }) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: '400px',
        backgroundColor: '#f5f5f5',
        border: `3px solid ${color}`,
        borderRadius: '12px',
        padding: '16px',
      }}
    >
      <h3 style={{ textAlign: 'center', color: color, marginTop: 0 }}>
        {title}
      </h3>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        {items.map((item) => (
          <TaskCard key={item.id} id={item.id} task={item.task} />
        ))}
      </SortableContext>
    </div>
  );
}

// Main component
export default function MultiContainer() {
  const [containers, setContainers] = useState({
    todo: [
      { id: 'task-1', task: 'Design the UI mockups' },
      { id: 'task-2', task: 'Set up project structure' },
      { id: 'task-3', task: 'Write documentation' },
    ],
    inProgress: [
      { id: 'task-4', task: 'Implement authentication' },
      { id: 'task-5', task: 'Create API endpoints' },
    ],
    done: [
      { id: 'task-6', task: 'Initialize repository' },
      { id: 'task-7', task: 'Install dependencies' },
    ],
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Find which container an item belongs to
  const findContainer = (id) => {
    if (id in containers) {
      return id;
    }
    return Object.keys(containers).find((key) =>
      containers[key].some((item) => item.id === id)
    );
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer) return;

    if (activeContainer === overContainer) {
      // Reordering within the same container
      const items = containers[activeContainer];
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);

      if (oldIndex !== newIndex) {
        setContainers((prev) => ({
          ...prev,
          [activeContainer]: arrayMove(items, oldIndex, newIndex),
        }));
      }
    } else {
      // Moving between containers
      const activeItems = containers[activeContainer];
      const overItems = containers[overContainer];
      const activeIndex = activeItems.findIndex((item) => item.id === active.id);
      const overIndex = overItems.findIndex((item) => item.id === over.id);

      const activeItem = activeItems[activeIndex];

      setContainers((prev) => ({
        ...prev,
        [activeContainer]: activeItems.filter((item) => item.id !== active.id),
        [overContainer]: [
          ...overItems.slice(0, overIndex >= 0 ? overIndex : overItems.length),
          activeItem,
          ...overItems.slice(overIndex >= 0 ? overIndex : overItems.length),
        ],
      }));
    }
  };

  const handleDragOver = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#2196f3' }}>
        Example 2: Kanban Board - Multi-Container Drag & Drop
      </h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '24px' }}>
        Drag tasks between different columns
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
      >
        <div style={{ display: 'flex', gap: '16px' }}>
          <Container
            id="todo"
            title="To Do"
            items={containers.todo}
            color="#f44336"
          />
          <Container
            id="inProgress"
            title="In Progress"
            items={containers.inProgress}
            color="#ff9800"
          />
          <Container
            id="done"
            title="Done"
            items={containers.done}
            color="#4caf50"
          />
        </div>
      </DndContext>

      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Advanced Concepts:</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>Multiple Containers:</strong> Managing separate droppable zones</li>
          <li><strong>onDragOver:</strong> Handle dragging between containers</li>
          <li><strong>findContainer:</strong> Track which container items belong to</li>
          <li><strong>closestCorners:</strong> Better collision detection for containers</li>
        </ul>
      </div>
    </div>
  );
}
