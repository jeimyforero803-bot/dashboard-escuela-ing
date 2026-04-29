export const buildingData = {
  main: {
    id: 'main',
    name: 'Edificio Principal',
    type: 'Administración y Aulas',
    metrics: {
      students: 1250,
      studentsTrend: '+5%',
      occupancy: 85,
      occupancyTrend: '+2%',
      conversions: 320,
      conversionsTrend: '+12%',
      energy: 450,
      energyTrend: '-3%'
    },
    activityData: [
      { time: '08:00', value: 200 },
      { time: '10:00', value: 800 },
      { time: '12:00', value: 1100 },
      { time: '14:00', value: 950 },
      { time: '16:00', value: 1250 },
      { time: '18:00', value: 600 },
      { time: '20:00', value: 150 }
    ],
    polygon: "280,500 510,400 740,510 510,610"
  },
  library: {
    id: 'library',
    name: 'Biblioteca y Centro Cultural',
    type: 'Estudio y Recreación',
    metrics: {
      students: 450,
      studentsTrend: '+15%',
      occupancy: 60,
      occupancyTrend: '+5%',
      conversions: 150,
      conversionsTrend: '+8%',
      energy: 300,
      energyTrend: '+1%'
    },
    activityData: [
      { time: '08:00', value: 50 },
      { time: '10:00', value: 150 },
      { time: '12:00', value: 300 },
      { time: '14:00', value: 450 },
      { time: '16:00', value: 400 },
      { time: '18:00', value: 350 },
      { time: '20:00', value: 200 }
    ],
    polygon: "660,600 890,520 1020,700 760,820"
  },
  lab: {
    id: 'lab',
    name: 'Edificio de Laboratorios',
    type: 'Investigación',
    metrics: {
      students: 300,
      studentsTrend: '+2%',
      occupancy: 95,
      occupancyTrend: '+0%',
      conversions: 85,
      conversionsTrend: '+4%',
      energy: 800,
      energyTrend: '+5%'
    },
    activityData: [
      { time: '08:00', value: 100 },
      { time: '10:00', value: 250 },
      { time: '12:00', value: 280 },
      { time: '14:00', value: 300 },
      { time: '16:00', value: 290 },
      { time: '18:00', value: 200 },
    ],
    polygon: "180,630 350,560 520,700 330,790"
  },
  cafe: {
    id: 'cafe',
    name: 'Cafetería Central',
    type: 'Bienestar y Recreación',
    metrics: {
      students: 850,
      studentsTrend: '+25%',
      occupancy: 98,
      occupancyTrend: '+10%',
      conversions: 420,
      conversionsTrend: '+5%',
      energy: 250,
      energyTrend: '-1%'
    },
    activityData: [
      { time: '08:00', value: 300 },
      { time: '10:00', value: 600 },
      { time: '12:00', value: 850 },
      { time: '14:00', value: 800 },
      { time: '16:00', value: 400 },
      { time: '18:00', value: 150 },
      { time: '20:00', value: 50 }
    ],
    polygon: ""
  },
  sports: {
    id: 'sports',
    name: 'Complejo Deportivo',
    type: 'Deportes',
    metrics: {
      students: 400,
      studentsTrend: '+30%',
      occupancy: 65,
      occupancyTrend: '+15%',
      conversions: 120,
      conversionsTrend: '+2%',
      energy: 150,
      energyTrend: '+8%'
    },
    activityData: [
      { time: '08:00', value: 50 },
      { time: '10:00', value: 120 },
      { time: '12:00', value: 200 },
      { time: '14:00', value: 150 },
      { time: '16:00', value: 350 },
      { time: '18:00', value: 400 },
      { time: '20:00', value: 250 }
    ],
    polygon: ""
  }
};
