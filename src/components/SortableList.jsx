import { useState } from 'react';
import {
  DndContext,
  closestCenter,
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

// SortableItem component - represents a single draggable item
function SortableItem({ id, name }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: '16px',
    margin: '8px 0',
    backgroundColor: isDragging ? '#e3f2fd' : '#fff',
    border: '2px solid #2196f3',
    borderRadius: '8px',
    cursor: 'grab',
    userSelect: 'none',
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {name}
    </div>
  );
}

// Main SortableList component
export default function SortableList() {
  const [items, setItems] = useState([
    { id: '1', name: 'Learn React Basics' },
    { id: '2', name: 'Understand useState Hook' },
    { id: '3', name: 'Learn dnd-kit Library' },
    { id: '4', name: 'Build Drag and Drop UI' },
    { id: '5', name: 'Master React Components' },
  ]);

  // Set up sensors for pointer and keyboard interactions
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end event
  function handleDragEnd(event) {
    const { active, over } = event;

    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#2196f3' }}>
        Example 1: Basic Sortable List
      </h2>
      <p style={{ textAlign: 'center', color: '#666' }}>
        Drag and drop to reorder the list items
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <SortableItem key={item.id} id={item.id} name={item.name} />
          ))}
        </SortableContext>
      </DndContext>

      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Key Concepts:</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>DndContext:</strong> Wraps draggable components</li>
          <li><strong>SortableContext:</strong> Manages sortable items</li>
          <li><strong>useSortable:</strong> Hook for individual items</li>
          <li><strong>arrayMove:</strong> Helper to reorder arrays</li>
          <li><strong>Sensors:</strong> Handle pointer and keyboard input</li>
        </ul>
      </div>
    </div>
  );
}
