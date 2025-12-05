# React + dnd-kit Learning Lab

A comprehensive learning project to master React and the dnd-kit drag-and-drop library through interactive examples.

## What You'll Learn

### React Fundamentals
- **Components**: Building reusable UI components
- **Hooks**: Using `useState` for state management
- **Props**: Passing data between components
- **Event Handling**: Managing user interactions
- **Conditional Rendering**: Showing different UI based on state

### dnd-kit Library
- **Core Concepts**: Understanding drag-and-drop mechanics
- **Sortable Lists**: Reordering items in a list
- **Multi-Container**: Moving items between different containers
- **Grid Layouts**: Arranging items in a 2D grid
- **Sensors**: Handling mouse, touch, and keyboard interactions
- **Collision Detection**: Different strategies for detecting overlaps

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone this repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (usually `http://localhost:5173`)

## Project Structure

```
src/
├── components/
│   ├── SortableList.jsx      # Example 1: Basic sortable list
│   ├── MultiContainer.jsx    # Example 2: Kanban board
│   └── GridLayout.jsx         # Example 3: Grid drag & drop
├── App.jsx                    # Main app with navigation
├── App.css                    # Global styles
└── main.jsx                   # Entry point
```

## Examples Breakdown

### Example 1: Sortable List
**Concepts Covered:**
- `DndContext` - The provider that enables drag and drop
- `SortableContext` - Manages a collection of sortable items
- `useSortable` - Hook to make individual items draggable
- `arrayMove` - Utility to reorder arrays
- `verticalListSortingStrategy` - Optimized for vertical lists

**Key Code:**
```jsx
<DndContext onDragEnd={handleDragEnd}>
  <SortableContext items={items} strategy={verticalListSortingStrategy}>
    {items.map(item => <SortableItem key={item.id} {...item} />)}
  </SortableContext>
</DndContext>
```

### Example 2: Kanban Board (Multi-Container)
**Concepts Covered:**
- Multiple droppable zones
- Moving items between containers
- `onDragOver` event handling
- `closestCorners` collision detection
- Complex state management

**Key Features:**
- Drag tasks between "To Do", "In Progress", and "Done" columns
- Visual feedback during dragging
- Maintains task order within columns

### Example 3: Grid Layout
**Concepts Covered:**
- `rectSortingStrategy` - Optimized for 2D grids
- CSS Grid for responsive layouts
- Handling grid-based positioning
- Visual feedback with emojis and labels

**Key Features:**
- Responsive grid that adapts to screen size
- Smooth animations during reordering
- Clear visual states for dragging

## React Concepts Explained

### 1. Components
Components are reusable pieces of UI. Each example is a component:

```jsx
function SortableList() {
  // Component logic
  return <div>UI goes here</div>
}
```

### 2. State with useState
State holds data that can change over time:

```jsx
const [items, setItems] = useState([...]); // Create state
setItems(newItems); // Update state
```

When state changes, React re-renders the component.

### 3. Props
Props pass data from parent to child components:

```jsx
<SortableItem id={item.id} name={item.name} />
```

### 4. Event Handlers
Functions that respond to user actions:

```jsx
function handleDragEnd(event) {
  // Do something when dragging ends
}
```

## dnd-kit Concepts Explained

### Core Components

1. **DndContext**
   - Wraps all draggable components
   - Manages the drag-and-drop state
   - Handles events like `onDragEnd`, `onDragStart`, `onDragOver`

2. **SortableContext**
   - Manages a collection of sortable items
   - Requires an array of item IDs
   - Uses a strategy for positioning (vertical, horizontal, grid)

3. **useSortable Hook**
   - Makes an individual component draggable
   - Returns properties like `listeners`, `attributes`, `transform`
   - Provides drag state (`isDragging`)

### Sensors
Sensors detect user input:

```jsx
const sensors = useSensors(
  useSensor(PointerSensor),  // Mouse and touch
  useSensor(KeyboardSensor)  // Keyboard navigation
);
```

### Collision Detection
Determines which item is being hovered over:
- `closestCenter` - Best for lists
- `closestCorners` - Best for multi-container
- `rectIntersection` - Best for grids

### Strategies
Define how items are positioned:
- `verticalListSortingStrategy` - For vertical lists
- `horizontalListSortingStrategy` - For horizontal lists
- `rectSortingStrategy` - For grids

## Learning Path

### Beginner (Start Here)
1. **Run the app** and play with Example 1 (Sortable List)
2. **Read** `src/components/SortableList.jsx` line by line
3. **Experiment**: Try changing the items array
4. **Modify**: Change colors, add more items, adjust spacing

### Intermediate
1. **Explore** Example 2 (Kanban Board)
2. **Understand** how items move between containers
3. **Challenge**: Add a 4th column (e.g., "Blocked")
4. **Challenge**: Add buttons to add/remove tasks

### Advanced
1. **Study** Example 3 (Grid Layout)
2. **Learn** about different sorting strategies
3. **Challenge**: Make the grid size configurable
4. **Challenge**: Add drag handles (only drag from specific area)
5. **Challenge**: Implement drag preview/overlay

## Common Patterns

### Pattern 1: Basic Drag End Handler
```jsx
function handleDragEnd(event) {
  const { active, over } = event;

  if (active.id !== over.id) {
    setItems((items) => {
      const oldIndex = items.findIndex(item => item.id === active.id);
      const newIndex = items.findIndex(item => item.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  }
}
```

### Pattern 2: Finding Containers
```jsx
const findContainer = (id) => {
  if (id in containers) return id;
  return Object.keys(containers).find(key =>
    containers[key].some(item => item.id === id)
  );
};
```

### Pattern 3: Sortable Item Structure
```jsx
function SortableItem({ id, content }) {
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
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {content}
    </div>
  );
}
```

## Tips and Tricks

1. **Always use unique IDs** for items (strings or numbers)
2. **Provide visual feedback** during dragging (opacity, scale, color)
3. **Test with keyboard** navigation for accessibility
4. **Use appropriate collision detection** for your layout
5. **Keep components small** and focused on one task
6. **Use CSS for smooth transitions** between positions

## Troubleshooting

### Items not dragging?
- Check that `useSortable` is inside a `SortableContext`
- Ensure you're spreading `{...attributes}` and `{...listeners}`
- Verify IDs are unique

### Items not reordering?
- Make sure `onDragEnd` is updating state correctly
- Check that you're using `arrayMove` properly
- Verify the `strategy` matches your layout

### Performance issues?
- Use `React.memo` for item components
- Limit the number of items rendered
- Use appropriate collision detection strategy

## Next Steps

After mastering these examples:

1. **Build your own project** using dnd-kit
2. **Explore advanced features**:
   - Drag handles
   - Drag overlays
   - Multiple drag
   - Nested sortables
3. **Add persistence**: Save order to localStorage or a database
4. **Improve accessibility**: Add ARIA labels and keyboard shortcuts

## Resources

- [dnd-kit Documentation](https://docs.dndkit.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT - Feel free to use this project for learning!

---

Happy Learning! 🚀
