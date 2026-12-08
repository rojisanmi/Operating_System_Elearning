import React, { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import NavbarPill from './components/NavbarPill';
import BoardCanvas from './components/BoardCanvas';
import FloatingToolbar from './components/FloatingToolbar';
import MindMapView from './components/MindMapView';
import ExerciseView from './components/ExerciseView';
import MemoryMindMapView from './components/MemoryMindMapView';
import MemoryExerciseView from './components/MemoryExerciseView';
import SchedulingMindMapView from './components/SchedulingMindMapView';
import SchedulingExerciseView from './components/SchedulingExerciseView';

const MINDMAP_DEFAULT_TRANSFORM = { x: 30, y: 25, scale: 0.58 };
const EXERCISE_DEFAULT_TRANSFORM = { x: 40, y: 20, scale: 0.92 };

export type ToolMode = 'select' | 'highlighter' | 'eraser';

type Page = 'landing' | 'deadlock' | 'memory' | 'scheduling';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [activeTab, setActiveTab] = useState<'mindmap' | 'exercises'>('mindmap');
  const [toolMode, setToolMode] = useState<ToolMode>('select');
  const [highlighterColor, setHighlighterColor] = useState('#facc15');
  const [highlighterSize, setHighlighterSize] = useState(24);
  const [eraserSize, setEraserSize] = useState(28);
  const [clearTrigger, setClearTrigger] = useState(0);
  const [transform, setTransform] = useState(MINDMAP_DEFAULT_TRANSFORM);

  const handleTabChange = useCallback((tab: 'mindmap' | 'exercises') => {
    setActiveTab(tab);
    if (tab === 'mindmap') {
      setTransform(MINDMAP_DEFAULT_TRANSFORM);
    } else {
      const availableWidth = window.innerWidth;
      const targetWidth = 1100 * EXERCISE_DEFAULT_TRANSFORM.scale;
      const centeredX = Math.max((availableWidth - targetWidth) / 2, 20);
      setTransform({ x: centeredX, y: 20, scale: EXERCISE_DEFAULT_TRANSFORM.scale });
    }
  }, []);

  const handleClearInk = useCallback(() => {
    setClearTrigger((prev) => prev + 1);
  }, []);

  const handleFitToScreen = useCallback(() => {
    if (activeTab === 'mindmap') {
      const targetW = currentPage === 'scheduling' ? 2350 : 3650;
      const targetH = currentPage === 'scheduling' ? 1480 : 2250;
      const scaleX = window.innerWidth / targetW;
      const scaleY = window.innerHeight / targetH;
      const scale = Math.min(scaleX, scaleY, 0.75);
      setTransform({ x: 20, y: 20, scale: Math.max(scale, 0.25) });
    } else {
      setTransform({
        x: Math.max((window.innerWidth - 1100 * 0.9) / 2, 20),
        y: 20,
        scale: 0.9,
      });
    }
  }, [activeTab, currentPage]);

  const handleSelectMaterial = useCallback(
    (material: 'deadlock' | 'memory' | 'scheduling') => {
      setCurrentPage(material);
      setActiveTab('mindmap');
      setTransform(MINDMAP_DEFAULT_TRANSFORM);
      setToolMode('select');
      setClearTrigger(0);
    },
    []
  );

  const handleBack = useCallback(() => {
    setCurrentPage('landing');
    setActiveTab('mindmap');
    setTransform(MINDMAP_DEFAULT_TRANSFORM);
    setToolMode('select');
  }, []);

  // Landing page
  if (currentPage === 'landing') {
    return <LandingPage onSelectMaterial={handleSelectMaterial} />;
  }

  // Material label for navbar
  const materialLabel =
    currentPage === 'deadlock'
      ? 'Deadlock Board'
      : currentPage === 'memory'
      ? 'Memori Board'
      : 'Scheduling Board';

  // Determine which content to render
  const renderContent = () => {
    if (currentPage === 'deadlock') {
      return activeTab === 'mindmap' ? <MindMapView /> : <ExerciseView />;
    }
    if (currentPage === 'memory') {
      return activeTab === 'mindmap' ? <MemoryMindMapView /> : <MemoryExerciseView />;
    }
    return activeTab === 'mindmap' ? <SchedulingMindMapView /> : <SchedulingExerciseView />;
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-50 select-none">
      {/* Top Floating Pill Navigation */}
      <NavbarPill
        activeTab={activeTab}
        onTabChange={handleTabChange}
        materialLabel={materialLabel}
        onBack={handleBack}
      />

      {/* Floating Toolbar (Highlighter, Eraser & Zoom Controls) */}
      <FloatingToolbar
        toolMode={toolMode}
        highlighterColor={highlighterColor}
        highlighterSize={highlighterSize}
        eraserSize={eraserSize}
        onSetToolMode={setToolMode}
        onColorChange={setHighlighterColor}
        onSizeChange={setHighlighterSize}
        onEraserSizeChange={setEraserSize}
        onClearInk={handleClearInk}
      />

      {/* Miro-Style Pan & Zoom Canvas with integrated Highlighter & Eraser */}
      <BoardCanvas
        toolMode={toolMode}
        highlighterColor={highlighterColor}
        highlighterSize={highlighterSize}
        eraserSize={eraserSize}
        clearTrigger={clearTrigger}
        transform={transform}
        onTransformChange={setTransform}
        onFitToScreen={handleFitToScreen}
      >
        {renderContent()}
      </BoardCanvas>
    </div>
  );
};

export default App;
