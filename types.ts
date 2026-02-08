
export enum ServiceCategory {
  DIGITAL = 'Digital Printing',
  SUBLIMATION = 'Sublimation Printing',
  OFFSET = 'Offset Printing',
  LASER = 'Laser Printing',
  CERTIFICATE = 'Certificate Printing'
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  imageUrl: string;
  priceStart?: string;
}

export interface RecommendationRequest {
  useCase: string;
  quantity: string;
  budget: string;
}

export interface AIRecommendation {
  recommendedService: string;
  reasoning: string;
  tips: string[];
}
