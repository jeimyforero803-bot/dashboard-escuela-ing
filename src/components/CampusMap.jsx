import React, { useState } from 'react';
import { buildingData } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Target } from 'lucide-react';

const HolographicMarker = ({ x, y, isSelected, onClick, label }) => (
  <motion.div 
    className={`holo-marker ${isSelected ? 'selected' : ''}`}
    style={{ position: 'absolute', left: `${x}%`, top: `${y}%` }}
    onClick={(e) => { e.stopPropagation(); onClick(); }}
    whileHover={{ scale: 1.2 }}
    whileTap={{ scale: 0.9 }}
  >
    <div className="pulse-ring"></div>
    <div className="marker-core"></div>
    <div className="marker-label">{label}</div>
  </motion.div>
);

const NodeEnvironment = ({ onSelectBuilding, selectedBuildingId, viewMode, setViewMode, hasPlayedIntro, setHasPlayedIntro }) => {
  const videoRef = React.useRef(null);

  // Lógica para estabilizar el dron de inmediato si ya corrió la intro
  React.useEffect(() => {
    if (viewMode === 'AERIAL' && videoRef.current && hasPlayedIntro) {
      const video = videoRef.current;
      const setEndFrame = () => {
        if (video.duration) {
          video.currentTime = video.duration - 0.1;
          video.pause();
        }
      };
      
      if (video.readyState >= 1) {
        setEndFrame();
      } else {
        video.addEventListener('loadedmetadata', setEndFrame);
        return () => video.removeEventListener('loadedmetadata', setEndFrame);
      }
    }
  }, [viewMode, hasPlayedIntro]);

  // Manejador del clic en marcador
  const handleMarkerClick = (building) => {
    setViewMode('DETAIL_NODE');
    onSelectBuilding(building);
  };

  // Lógica para estabilizar el dron suavemente al final la primera vez
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      if (videoRef.current.currentTime >= videoRef.current.duration - 0.1) {
        videoRef.current.pause();
        setHasPlayedIntro(true);
      }
    }
  };

  const getImageForNode = (id) => {
    switch (id) {
      case 'main': return '/main-render.png';
      case 'cafe': return '/cafe-render.png';
      case 'sports': return '/sports-render.png';
      case 'library':
      default: return '/library-render-wide.png';
    }
  };

  return (
    <div className="node-environment">
      <AnimatePresence>
        {/* NODO 1: VISTA AÉREA (CON VIDEO DE FONDO) */}
        {viewMode === 'AERIAL' && (
          <motion.div
            key="aerial-node"
            className="node-layer"
            initial={{ opacity: 0, scale: 1.1, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ 
              opacity: 0, 
              scale: 2.5, 
              rotate: 5, 
              filter: 'blur(10px)' 
            }}
            transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Video Aéreo */}
            <video 
              ref={videoRef}
              src="/main-bg.mp4" 
              autoPlay={!hasPlayedIntro}
              muted 
              playsInline 
              onTimeUpdate={handleTimeUpdate}
              className="node-image" 
              style={{ objectFit: 'cover' }}
            />
            
            {/* Marcadores Interactivos Flotantes */}
            <div className="markers-container">
              <HolographicMarker 
                x={75} y={55} 
                label="Biblioteca"
                isSelected={selectedBuildingId === 'library'}
                onClick={() => handleMarkerClick(buildingData.library)}
              />
              <HolographicMarker 
                x={40} y={45} 
                label="Edificio Principal"
                isSelected={selectedBuildingId === 'main'}
                onClick={() => handleMarkerClick(buildingData.main)}
              />
              <HolographicMarker 
                x={25} y={65} 
                label="Cafetería Central"
                isSelected={selectedBuildingId === 'cafe'}
                onClick={() => handleMarkerClick(buildingData.cafe)}
              />
              <HolographicMarker 
                x={85} y={30} 
                label="Canchas"
                isSelected={selectedBuildingId === 'sports'}
                onClick={() => handleMarkerClick(buildingData.sports)}
              />
            </div>
          </motion.div>
        )}

        {/* NODO 2: VISTAS DE DETALLE (Perspectiva de Estudiante) */}
        {viewMode === 'DETAIL_NODE' && (
          <motion.div
            key="detail-node"
            className="node-layer"
            initial={{ 
              opacity: 0, 
              scale: 0.8, // Viene de atrás
              rotate: -2 
            }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: 0,
              filter: 'blur(0px)'
            }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
          >
            <img 
              src={getImageForNode(selectedBuildingId)} 
              alt="Vista Detalle" 
              className="node-image" 
              style={{ objectFit: 'cover' }} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="vignette-overlay"></div>
    </div>
  );
};

export default NodeEnvironment;
