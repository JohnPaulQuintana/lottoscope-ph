import { api } from "../lib/api";

// Request
export interface AnalyzeCombinationRequest {
  combination: number[];
}

// Game information
export interface AnalysisGame {
  key: string;
  name: string;
  slug: string;
  type: string;
  pickCount: number;
  minNumber: number;
  maxNumber: number;
}

// Frequency information
export interface NumberFrequency {
  number: number;
  appearances: number;
  appearanceRate: number;
}

export interface HistoricalFrequency {
  totalDraws: number;
  numbers: NumberFrequency[];
}

export interface RecentFrequency {
  recentDrawCount: number;
  numbers: NumberFrequency[];
}

// Other analysis metrics
export interface ParityAnalysis {
  odd: number;
  even: number;
  description: string;
}

export interface RangeBoundary {
  min: number;
  max: number;
}

export interface RangeAnalysis {
  boundaries: {
    low: RangeBoundary;
    middle: RangeBoundary;
    high: RangeBoundary;
  };
  distribution: {
    low: number;
    middle: number;
    high: number;
  };
  description: string;
}

export interface SumAnalysis {
  combinationSum: number;
  historicalAverage: number;
  differenceFromAverage: number;
  description: string;
}

// Scoring breakdown
export interface AnalysisBreakdown {
  frequency: number;
  recentFrequency: number;
  parity: number;
  range: number;
  sum: number;
}

// Complete analysis
export interface CombinationAnalysisResult {
  combination: number[];
  score: number;
  rating: string;
  breakdown: AnalysisBreakdown;
  analysis: {
    historicalFrequency: HistoricalFrequency;
    recentFrequency: RecentFrequency;
    parity: ParityAnalysis;
    range: RangeAnalysis;
    sum: SumAnalysis;
  };
  disclaimer: string;
}

// API response
export interface AnalyzeCombinationResponse {
  success: boolean;
  data: {
    game: AnalysisGame;
    source: string;
    fetchedAt: string;
    historicalDraws: number;
    recentDrawCount: number;
    result: CombinationAnalysisResult;
  };
}

// Service function
export async function analyzeCombination(
  game: string,
  combination: number[],
): Promise<AnalyzeCombinationResponse> {
  return api.post<AnalyzeCombinationResponse, AnalyzeCombinationRequest>(
    `/analytics/analyze/${encodeURIComponent(game)}`,
    {
      combination,
    },
  );
}
