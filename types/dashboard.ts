export type TrendDirection = "up" | "down";

export interface Kpi {
  id: string;
  label: string;
  value: string;
  trend: string;
  comparison: string;
  direction: TrendDirection;
}

export type ParcelStatus = "optimal" | "watch" | "stress";

export interface ParcelGisData {
  centroid: {
    lat: number;
    lng: number;
  };
  geohash: string;
  elevationM: number;
  slopePct: number;
  soilZone: string;
  boundary: Array<{
    lat: number;
    lng: number;
  }>;
}

export interface Parcel {
  id: string;
  name: string;
  coordinates: string;
  areaHa: number;
  cropStage: string;
  healthScore: number;
  status: ParcelStatus;
  gis: ParcelGisData;
}

export type InsightSeverity = "high" | "medium" | "low";

export interface Insight {
  title: string;
  message: string;
  severity: InsightSeverity;
}

export interface YieldPoint {
  month: string;
  actualYield: number;
  predictedYield: number;
}

export interface CompoundPoint {
  compound: string;
  concentration: number;
}

export interface ExtractionBatch {
  batchId: string;
  harvestDate: string;
  dryingMethod: string;
  extractionYield: string;
  qualityScore: number;
}

export interface Traceability {
  batchId: string;
  harvestDate: string;
  parcel: string;
  extractionDate: string;
  laboratoryStatus: string;
  products: string[];
}

export interface ConsumerTimeline {
  title: string;
  stages: string[];
  currentStage: string;
}

export interface SustainabilityMetric {
  label: string;
  value: number;
  unit: string;
}

export interface WeatherMetric {
  label: string;
  value: string;
  trend: string;
  direction: TrendDirection;
}

export type WeatherCondition = "sunny" | "cloudy" | "rain" | "partly";

export interface WeatherForecastDay {
  day: string;
  temp: string;
  rainChance: string;
  condition: WeatherCondition;
}

export interface AgronomicRisk {
  label: string;
  level: "LOW" | "MEDIUM" | "HIGH" | "NONE";
}

export interface ParcelDetail {
  title: string;
  coordinates: string;
  area: string;
  variety: string;
  growthStage: string;
  daysSincePlanting: number;
  ndvi: number;
  healthScore: string;
  expectedHarvest: string;
}

export interface ParcelHistoryPoint {
  year: string;
  yieldTons: number;
  oilYieldLiters: number;
}

export interface SatellitePanel {
  ndvi: number;
  vegetationStatus: string;
}

export interface SoilPanel {
  moisture: string;
  temperature: string;
  ph: string;
}

export interface SensorPanel {
  leafWetness: string;
  airTemperature: string;
  humidity: string;
}

export interface ExtractionPrediction {
  estimatedOilYieldPerHectare: string;
  extractionReadiness: string;
  qualityForecast: string;
}

export interface ParcelDashboard {
  parcel: Parcel;
  kpis: Kpi[];
  weatherCurrent: WeatherMetric[];
  weatherForecast7d: WeatherForecastDay[];
  agronomicRisks: AgronomicRisk[];
  parcelDetail: ParcelDetail;
  yieldForecast: YieldPoint[];
  parcelYieldHistory: ParcelHistoryPoint[];
  satelliteHealth: SatellitePanel;
  soilConditions: SoilPanel;
  environmentalSensors: SensorPanel;
  aiInsights: string[];
  extractionPrediction: ExtractionPrediction;
  compoundPrediction: CompoundPoint[];
}

export interface ParcelSelectorOption {
  id: string;
  label: string;
}

export interface DashboardData {
  period: string;
  defaultParcelId: string;
  parcelSelectorOptions: ParcelSelectorOption[];
  kpis: Kpi[];
  parcels: Parcel[];
  insights: Insight[];
  yieldForecast: YieldPoint[];
  compoundPrediction: CompoundPoint[];
  extractionBatches: ExtractionBatch[];
  traceability: Traceability;
  consumerTimeline: ConsumerTimeline;
  sustainabilityMetrics: SustainabilityMetric[];
  parcelDashboards: Record<string, ParcelDashboard>;
}
