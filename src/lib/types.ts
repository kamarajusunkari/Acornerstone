export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  suitableFor?: string[];
  solutions?: string[];
  applications?: string[];
  productApplications?: string[];
  repairFocus?: string[];
  tag: string;
  iconName: string;
}

export interface BrandProduct {
  name: string;
  tagline: string;
  description: string;
  badge: string;
  applications: string[];
  solutions?: string[];
  color: string;
  popularSystems: string[];
}

export interface DiagnosticProblem {
  id: string;
  title: string;
  shortDesc: string;
  severity: 'Critical' | 'High' | 'Moderate';
  commonCauses: string[];
  impactRisk: string;
  recommendedSystem: string;
  chemicalBrands: string[];
  actionSteps: string[];
  applicationArea: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  keyDeliverable: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Terrace' | 'Basement' | 'Concrete Repair' | 'Protective Coatings' | 'Industrial' | 'Bathroom';
  location: string;
  areaSqFt: number;
  systemUsed: string;
  problemSolved: string;
  status: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Waterproofing' | 'Chemicals' | 'Execution';
  question: string;
  answer: string;
}

export interface EstimationRequest {
  areaType: 'Terrace' | 'Roof' | 'Bathroom' | 'Basement' | 'External Wall' | 'Water Tank';
  squareFeet: number;
  structureAge: 'New Construction' | '1-5 Years' | '5-15 Years' | '15+ Years';
  leakageSeverity: 'Preventive Protection' | 'Minor Dampness' | 'Active Water Seepage' | 'Severe Structural Cracks';
  brandPreference?: 'Dr. Fixit' | 'Fosroc' | 'MYK Arment' | 'Expert Recommended';
}

export interface EstimationResult {
  estimatedCostRange: {
    min: number;
    max: number;
    currency: string;
  };
  recommendedLayers: {
    layerName: string;
    chemicalSystem: string;
    coveragePerSqFt: string;
  }[];
  materialRequirement: {
    primerKg: number;
    membraneLiters: number;
    sealantTubes: number;
    topCoatLiters: number;
  };
  estimatedDurationDays: number;
  warrantyYears: number;
  recommendedBrand: string;
}

export interface ConsultationSubmission {
  fullName: string;
  phone: string;
  email?: string;
  location?: string;
  serviceCategory: string;
  areaSize?: string;
  propertyType: 'Residential' | 'Commercial' | 'Industrial';
  problemDescription: string;
  preferredContact: 'WhatsApp' | 'Phone Call' | 'Site Visit';
}
