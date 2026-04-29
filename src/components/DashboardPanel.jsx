import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  Zap, 
  CheckCircle,
  X,
  Activity
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

const MetricCard = ({ icon: Icon, label, value, trend, trendUp, delay }) => (
  <motion.div 
    className="metric-card"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4, type: "spring", stiffness: 100 }}
    whileHover={{ scale: 1.05, borderColor: "rgba(0, 229, 255, 0.5)" }}
  >
    <Icon className="metric-icon" size={20} />
    <span className="metric-label">{label}</span>
    <span className="metric-value">{value}</span>
    <span className={`metric-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>
      {trend} {trendUp ? '↑' : '↓'}
    </span>
  </motion.div>
);

const DashboardPanel = ({ data, onClose }) => {
  return (
    <AnimatePresence>
      {data && (
        <motion.div 
          className="side-panel glass-panel"
          initial={{ x: "120%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "120%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          <div className="panel-header">
            <div>
              <motion.h2 
                className="panel-title"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {data.name}
              </motion.h2>
              <motion.p 
                className="panel-subtitle"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                {data.type}
              </motion.p>
            </div>
            <motion.button 
              className="close-btn" 
              onClick={onClose} 
              aria-label="Close"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>
          </div>

          <div className="metrics-grid">
            <MetricCard 
              icon={Users} 
              label="Estudiantes" 
              value={data.metrics.students} 
              trend={data.metrics.studentsTrend}
              trendUp={data.metrics.studentsTrend.includes('+')}
              delay={0.3}
            />
            <MetricCard 
              icon={CheckCircle} 
              label="Ocupación (%)" 
              value={data.metrics.occupancy} 
              trend={data.metrics.occupancyTrend}
              trendUp={data.metrics.occupancyTrend.includes('+')}
              delay={0.4}
            />
            <MetricCard 
              icon={TrendingUp} 
              label="Conversiones" 
              value={data.metrics.conversions} 
              trend={data.metrics.conversionsTrend}
              trendUp={data.metrics.conversionsTrend.includes('+')}
              delay={0.5}
            />
            <MetricCard 
              icon={Zap} 
              label="Consumo (kWh)" 
              value={data.metrics.energy} 
              trend={data.metrics.energyTrend}
              trendUp={data.metrics.energyTrend.includes('+')}
              delay={0.6}
            />
          </div>

          <motion.div 
            className="chart-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 className="chart-title" style={{ margin: 0 }}>Actividad en Tiempo Real</h3>
              <Activity size={16} color="var(--accent-cyan)" />
            </div>
            
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.activityData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="rgba(255,255,255,0.4)" 
                    fontSize={11} 
                    tickMargin={10}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.4)" 
                    fontSize={11}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(10, 15, 26, 0.95)', 
                      border: '1px solid rgba(0, 229, 255, 0.4)',
                      borderRadius: '12px',
                      color: '#fff',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
                    }}
                    itemStyle={{ color: '#00e5ff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#00e5ff" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    activeDot={{ r: 6, fill: '#fff', stroke: '#00e5ff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DashboardPanel;
