import { api } from "../lib/api";

export interface PredictionBreakdown {
  frequency: number;
  recentFrequency: number;
  parity: number;
  range: number;
  sum: number;
}

export interface PredictionFrequencyNumber {
  number: number;
  appearances: number;
  appearanceRate: number;
}

export interface PredictionHistoricalFrequency {
  totalDraws: number;
  numbers: PredictionFrequencyNumber[];
}

export interface PredictionRecentFrequency {
  recentDrawCount: number;
  numbers: PredictionFrequencyNumber[];
}

export interface PredictionParity {
  odd: number;
  even: number;
  description: string;
}

export interface PredictionRange {
  boundaries: {
    low: {
      min: number;
      max: number;
    };
    middle: {
      min: number;
      max: number;
    };
    high: {
      min: number;
      max: number;
    };
  };
  distribution: {
    low: number;
    middle: number;
    high: number;
  };
  description: string;
}

export interface PredictionSum {
  combinationSum: number;
  historicalAverage: number;
  differenceFromAverage: number;
  description: string;
}

export interface PredictionAnalysis {
  historicalFrequency: PredictionHistoricalFrequency;
  recentFrequency: PredictionRecentFrequency;
  parity: PredictionParity;
  range: PredictionRange;
  sum: PredictionSum;
}

export interface PredictionRecommendation {
  ranking: number;
  combination: number[];
  score: number;
  breakdown: PredictionBreakdown;
  analysis: PredictionAnalysis;
}

export interface PredictionsResponse {
  success: boolean;
  data: {
    game: {
      key: string;
      name: string;
      slug: string;
      type: string;
      pickCount: number;
      minNumber: number;
      maxNumber: number;
    };
    source: string;
    fetchedAt: string;
    historicalDraws: number;
    generatedCandidates: number;
    recentDrawCount: number;
    recommendationCount: number;
    recommendations: PredictionRecommendation[];
  };
}

export const predictionsService = {
  getByGame: (game: string): Promise<PredictionsResponse> =>
    api.get<PredictionsResponse>(`/predictions/${game}`),
};
