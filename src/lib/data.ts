import type { Stock, MarketIndex, OPCVM } from './types';

// Moroccan Stock Market Data
export const marketIndices: MarketIndex[] = [
  { name: 'MASI', value: 14892.35, change: 45.23, changePercent: 0.30 },
  { name: 'MADEX', value: 12045.67, change: -12.45, changePercent: -0.10 },
  { name: 'MASI 20', value: 1234.56, change: 8.90, changePercent: 0.73 },
  { name: 'FTSE CSE Morocco 15', value: 13567.89, change: 23.45, changePercent: 0.17 },
];

export const stocks: Stock[] = [
  { ticker: 'IAM', name: 'Maroc Telecom', sector: 'Telecommunications', price: 118.50, change: 2.30, changePercent: 1.98, volume: 125000, marketCap: 104200000000, high52Week: 135.00, low52Week: 105.00 },
  { ticker: 'ATW', name: 'Attijariwafa Bank', sector: 'Banking', price: 485.00, change: -3.50, changePercent: -0.72, volume: 85000, marketCap: 98500000000, high52Week: 520.00, low52Week: 420.00 },
  { ticker: 'BCP', name: 'Banque Centrale Populaire', sector: 'Banking', price: 265.00, change: 1.80, changePercent: 0.68, volume: 62000, marketCap: 54300000000, high52Week: 290.00, low52Week: 235.00 },
  { ticker: 'BOA', name: 'Bank of Africa', sector: 'Banking', price: 178.50, change: -1.20, changePercent: -0.67, volume: 45000, marketCap: 32100000000, high52Week: 195.00, low52Week: 155.00 },
  { ticker: 'LBV', name: 'Label Vie', sector: 'Retail', price: 4250.00, change: 85.00, changePercent: 2.04, volume: 3200, marketCap: 11800000000, high52Week: 4500.00, low52Week: 3800.00 },
  { ticker: 'CIH', name: 'CIH Bank', sector: 'Banking', price: 312.00, change: 4.50, changePercent: 1.46, volume: 28000, marketCap: 9200000000, high52Week: 340.00, low52Week: 280.00 },
  { ticker: 'TQM', name: 'Taqa Morocco', sector: 'Energy', price: 1180.00, change: -15.00, changePercent: -1.26, volume: 12000, marketCap: 28500000000, high52Week: 1350.00, low52Week: 1050.00 },
  { ticker: 'MNG', name: 'Managem', sector: 'Mining', price: 2450.00, change: 45.00, changePercent: 1.87, volume: 8500, marketCap: 22400000000, high52Week: 2800.00, low52Week: 2100.00 },
  { ticker: 'LHM', name: 'LafargeHolcim Maroc', sector: 'Building Materials', price: 1850.00, change: 12.00, changePercent: 0.65, volume: 6800, marketCap: 34200000000, high52Week: 2100.00, low52Week: 1650.00 },
  { ticker: 'CSR', name: 'Cosumar', sector: 'Food & Beverages', price: 195.00, change: -2.50, changePercent: -1.27, volume: 42000, marketCap: 18200000000, high52Week: 220.00, low52Week: 175.00 },
  { ticker: 'ADH', name: 'Addoha', sector: 'Real Estate', price: 9.85, change: 0.15, changePercent: 1.55, volume: 890000, marketCap: 3180000000, high52Week: 12.50, low52Week: 8.20 },
  { ticker: 'HPS', name: 'HPS', sector: 'Technology', price: 6850.00, change: 125.00, changePercent: 1.86, volume: 1200, marketCap: 4850000000, high52Week: 7200.00, low52Week: 5800.00 },
];

export const opcvmFunds: OPCVM[] = [
  { id: '1', name: 'CDG Actions', category: 'actions', manager: 'CDG Capital Gestion', nav: 1245.67, performance1Y: 12.5, riskLevel: 4 },
  { id: '2', name: 'Attijari Actions', category: 'actions', manager: 'Wafa Gestion', nav: 987.34, performance1Y: 8.3, riskLevel: 4 },
  { id: '3', name: 'RMA Cap Dynamique', category: 'diversifie', manager: 'RMA Asset Management', nav: 156.78, performance1Y: 6.2, riskLevel: 3 },
  { id: '4', name: 'BMCI Trésor Plus', category: 'monetaire', manager: 'BMCI Asset Management', nav: 1123.45, performance1Y: 2.8, riskLevel: 1 },
  { id: '5', name: 'Upline Oblig Plus', category: 'obligations', manager: 'Upline Capital Management', nav: 134.56, performance1Y: 4.5, riskLevel: 2 },
  { id: '6', name: 'CFG Rendement', category: 'obligations', manager: 'CFG Gestion', nav: 112.89, performance1Y: 3.9, riskLevel: 2 },
  { id: '7', name: 'Capital Trust Monétaire', category: 'monetaire', manager: 'Capital Trust Gestion', nav: 1056.78, performance1Y: 2.5, riskLevel: 1 },
  { id: '8', name: 'BMCE Capital Actions', category: 'actions', manager: 'BMCE Capital Gestion', nav: 234.56, performance1Y: 15.2, riskLevel: 5 },
];

export const sectors = [
  { id: 'banking', name: 'Banking', nameAr: 'البنوك', nameFr: 'Banques' },
  { id: 'telecom', name: 'Telecommunications', nameAr: 'الاتصالات', nameFr: 'Télécommunications' },
  { id: 'energy', name: 'Energy', nameAr: 'الطاقة', nameFr: 'Énergie' },
  { id: 'mining', name: 'Mining', nameAr: 'التعدين', nameFr: 'Mines' },
  { id: 'realestate', name: 'Real Estate', nameAr: 'العقارات', nameFr: 'Immobilier' },
  { id: 'retail', name: 'Retail', nameAr: 'التجزئة', nameFr: 'Distribution' },
  { id: 'building', name: 'Building Materials', nameAr: 'مواد البناء', nameFr: 'Matériaux de construction' },
  { id: 'food', name: 'Food & Beverages', nameAr: 'الغذاء والمشروبات', nameFr: 'Agroalimentaire' },
  { id: 'tech', name: 'Technology', nameAr: 'التكنولوجيا', nameFr: 'Technologie' },
];

export const pricingPlans = [
  {
    id: 'free',
    name: { ar: 'مجاني', fr: 'Gratuit', en: 'Free' },
    price: 0,
    features: {
      ar: ['5 أسهم في قائمة المتابعة', 'بيانات متأخرة 15 دقيقة', 'رسوم بيانية أساسية', 'تنبيه واحد'],
      fr: ['5 actions en watchlist', 'Données différées 15 min', 'Graphiques basiques', '1 alerte'],
      en: ['5 stocks in watchlist', '15 min delayed data', 'Basic charts', '1 alert'],
    },
  },
  {
    id: 'premium',
    name: { ar: 'متميز', fr: 'Premium', en: 'Premium' },
    price: 199,
    recommended: true,
    features: {
      ar: ['قوائم متابعة غير محدودة', 'بيانات فورية', 'رسوم بيانية متقدمة', '50 تنبيه', 'تحليل OPCVM', 'تصدير البيانات'],
      fr: ['Watchlists illimitées', 'Données temps réel', 'Graphiques avancés', '50 alertes', 'Analyse OPCVM', 'Export de données'],
      en: ['Unlimited watchlists', 'Real-time data', 'Advanced charts', '50 alerts', 'OPCVM analysis', 'Data export'],
    },
  },
  {
    id: 'enterprise',
    name: { ar: 'مؤسسات', fr: 'Entreprise', en: 'Enterprise' },
    price: 999,
    features: {
      ar: ['كل مميزات Premium', 'API كامل', 'تحليلات AI', 'دعم مخصص', 'تقارير مخصصة', 'SLA مضمون'],
      fr: ['Toutes fonctionnalités Premium', 'API complet', 'Analyses IA', 'Support dédié', 'Rapports personnalisés', 'SLA garanti'],
      en: ['All Premium features', 'Full API access', 'AI analytics', 'Dedicated support', 'Custom reports', 'Guaranteed SLA'],
    },
  },
];

export const features = [
  {
    id: 'realtime',
    icon: 'activity',
    title: { ar: 'بيانات فورية', fr: 'Données temps réel', en: 'Real-time Data' },
    description: { ar: 'تتبع أسعار الأسهم والمؤشرات لحظة بلحظة', fr: 'Suivez les cours et indices en temps réel', en: 'Track stock prices and indices moment by moment' },
  },
  {
    id: 'analysis',
    icon: 'chart',
    title: { ar: 'تحليل متقدم', fr: 'Analyse avancée', en: 'Advanced Analysis' },
    description: { ar: 'أدوات تحليل فني وأساسي احترافية', fr: 'Outils d\'analyse technique et fondamentale', en: 'Professional technical and fundamental analysis tools' },
  },
  {
    id: 'opcvm',
    icon: 'briefcase',
    title: { ar: 'تتبع OPCVM', fr: 'Suivi OPCVM', en: 'OPCVM Tracking' },
    description: { ar: 'مقارنة وتحليل صناديق الاستثمار', fr: 'Comparez et analysez les fonds d\'investissement', en: 'Compare and analyze investment funds' },
  },
  {
    id: 'alerts',
    icon: 'bell',
    title: { ar: 'تنبيهات ذكية', fr: 'Alertes intelligentes', en: 'Smart Alerts' },
    description: { ar: 'إشعارات فورية عند تحقق شروطك', fr: 'Notifications instantanées selon vos critères', en: 'Instant notifications when your conditions are met' },
  },
  {
    id: 'education',
    icon: 'book',
    title: { ar: 'محتوى تعليمي', fr: 'Contenu éducatif', en: 'Educational Content' },
    description: { ar: 'تعلم أساسيات الاستثمار في السوق المغربي', fr: 'Apprenez les bases de l\'investissement au Maroc', en: 'Learn investment basics in the Moroccan market' },
  },
  {
    id: 'ai',
    icon: 'brain',
    title: { ar: 'رؤى الذكاء الاصطناعي', fr: 'Insights IA', en: 'AI Insights' },
    description: { ar: 'توصيات وتحليلات مدعومة بالذكاء الاصطناعي', fr: 'Recommandations et analyses basées sur l\'IA', en: 'AI-powered recommendations and analysis' },
  },
];

// Chart data generator
export const generateChartData = (days: number) => {
  const data = [];
  let value = 14500;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    value = value + (Math.random() - 0.48) * 100;
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(value * 100) / 100,
      volume: Math.floor(Math.random() * 1000000) + 500000,
    });
  }

  return data;
};
