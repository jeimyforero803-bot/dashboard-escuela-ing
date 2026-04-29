import React, { useState } from 'react';
import { motion } from 'framer-motion';
import NodeEnvironment from './components/CampusMap'; // Componente renombrado
import DashboardPanel from './components/DashboardPanel';
import { Undo2 } from 'lucide-react';
import './App.css';

function App() {
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [viewMode, setViewMode] = useState('AERIAL'); // 'AERIAL', 'DETAIL_NODE'
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);

  const handleSelectBuilding = (building) => {
    setSelectedBuilding(building);
    setHasPlayedIntro(true); // Si hace clic, ya cuenta como que se estabilizó
  };

  const handleClosePanel = () => {
    setSelectedBuilding(null);
  };

  const handleReturnToSky = () => {
    setViewMode('AERIAL');
    setSelectedBuilding(null);
  };

  return (
    <div className="app-container">
      <NodeEnvironment 
        onSelectBuilding={handleSelectBuilding} 
        selectedBuildingId={selectedBuilding?.id}
        viewMode={viewMode}
        setViewMode={setViewMode}
        hasPlayedIntro={hasPlayedIntro}
        setHasPlayedIntro={setHasPlayedIntro}
      />
      
      <div className="dashboard-overlay">
        <motion.div 
          className="top-bar glass-panel"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        >
          <img 
            src="/Logo.png" 
            alt="Escuela Colombiana de Ingeniería Julio Garavito" 
            className="school-logo"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </motion.div>

        {viewMode === 'DETAIL_NODE' && selectedBuilding && (
          <DashboardPanel 
            data={selectedBuilding} 
            onClose={handleClosePanel} 
          />
        )}
      </div>

      {/* Botón para volver al cielo si estamos en un nodo de edificio */}
      {viewMode === 'DETAIL_NODE' && (
        <motion.button
          className="return-btn glass-panel"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,59,0,0.8)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReturnToSky}
        >
          <Undo2 size={20} />
          <span>Volver al Modo Aéreo</span>
        </motion.button>
      )}
    </div>
  );
}

export default App;
