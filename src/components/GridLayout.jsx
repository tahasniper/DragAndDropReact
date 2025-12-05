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
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Individual grid item
function GridItem({ id, emoji, label }) {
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
    width: '120px',
    height: '120px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDragging ? '#e3f2fd' : '#fff',
    border: '2px solid #2196f3',
    borderRadius: '12px',
    cursor: 'grab',
    userSelect: 'none',
    opacity: isDragging ? 0.5 : 1,
    fontSize: '14px',
    fontWeight: 'bold',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{ fontSize: '48px', marginBottom: '8px' }}>{emoji}</div>
      <div>{label}</div>
    </div>
  );
}

// Main GridLayout component
export default function GridLayout() {
  const [items, setItems] = useState([
    { id: '1', emoji: '⚛️', label: 'React' },
    { id: '2', emoji: '📦', label: 'Components' },
    { id: '3', emoji: '🎯', label: 'Props' },
    { id: '4', emoji: '🔄', label: 'State' },
    { id: '5', emoji: '🎣', label: 'Hooks' },
    { id: '6', emoji: '🚀', label: 'Effects' },
    { id: '7', emoji: '🎨', label: 'Styling' },
    { id: '8', emoji: '🔗', label: 'Routing' },
    { id: '9', emoji: '📡', label: 'API' },
    { id: '10', emoji: '💾', label: 'Storage' },
    { id: '11', emoji: '🔐', label: 'Auth' },
    { id: '12', emoji: '✨', label: 'UI/UX' },
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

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
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#2196f3' }}>
        Example 3: Grid Drag & Drop
      </h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '24px' }}>
        Rearrange items in a grid layout
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={rectSortingStrategy}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
              gap: '16px',
              padding: '16px',
              backgroundColor: '#f5f5f5',
              borderRadius: '12px',
            }}
          >
            {items.map((item) => (
              <GridItem
                key={item.id}
                id={item.id}
                emoji={item.emoji}
                label={item.label}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Grid-Specific Concepts:</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><strong>rectSortingStrategy:</strong> Optimized for grid layouts</li>
          <li><strong>CSS Grid:</strong> Flexible grid layout with auto-fill</li>
          <li><strong>2D Positioning:</strong> Handle both rows and columns</li>
          <li><strong>Responsive Design:</strong> Grid adapts to container size</li>
        </ul>
      </div>
    </div>
  );
}
