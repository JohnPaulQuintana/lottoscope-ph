import { api } from "../lib/api";

export interface PredictionBreakdown {
  frequency: number;
  recentFrequency: number;
  parity: number;
  range: number;
  sum: number;
}

export interface PredictionRecommendation {
  ranking: number;
  combination: number[];
  score: number;
  breakdown: PredictionBreakdown;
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
