import { useState } from 'react';
import SortableList from './components/SortableList';
import MultiContainer from './components/MultiContainer';
import GridLayout from './components/GridLayout';
import './App.css';

function App() {
  const [activeExample, setActiveExample] = useState('sortable');

  const examples = [
    { id: 'sortable', name: 'Sortable List', component: <SortableList /> },
    { id: 'kanban', name: 'Kanban Board', component: <MultiContainer /> },
    { id: 'grid', name: 'Grid Layout', component: <GridLayout /> },
  ];

  return (
    <div style={{ padding: '20px', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{
          fontSize: '3em',
          margin: '0 0 10px 0',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          React + dnd-kit Learning Lab
        </h1>
        <p style={{ fontSize: '1.2em', color: '#666', margin: 0 }}>
          Interactive examples to master drag and drop in React
        </p>
      </header>

      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '40px',
        flexWrap: 'wrap',
      }}>
        {examples.map((example) => (
          <button
            key={example.id}
            onClick={() => setActiveExample(example.id)}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: activeExample === example.id ? '#2196f3' : '#e0e0e0',
              color: activeExample === example.id ? '#fff' : '#333',
              transition: 'all 0.3s ease',
              boxShadow: activeExample === example.id
                ? '0 4px 12px rgba(33, 150, 243, 0.4)'
                : '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            {example.name}
          </button>
        ))}
      </nav>

      <main>
        {examples.find((ex) => ex.id === activeExample)?.component}
      </main>

      <footer style={{
        marginTop: '60px',
        padding: '20px',
        textAlign: 'center',
        color: '#666',
        borderTop: '2px solid #e0e0e0',
      }}>
        <p style={{ margin: '0 0 10px 0' }}>
          Built with React + Vite + dnd-kit
        </p>
        <p style={{ margin: 0, fontSize: '14px' }}>
          Explore the code in <code style={{
            backgroundColor: '#f5f5f5',
            padding: '2px 8px',
            borderRadius: '4px'
          }}>src/components/</code> to learn how it works
        </p>
      </footer>
    </div>
  );
}

export default App;
