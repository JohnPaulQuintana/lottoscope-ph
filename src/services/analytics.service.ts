import { api } from "../lib/api";

export interface NumberFrequency {
  number: number;
  count: number;
  percentage: number;
}

export interface FrequencyResponse {
  success: boolean;
  data: {
    game: {
      key: string;
      name: string;
      slug: string;
      type: string;
    };
    source: string;
    fetchedAt: string;
    totalDraws: number;
    totalNumbers: number;
    frequency: NumberFrequency[];
    mostFrequent: NumberFrequency[];
    leastFrequent: NumberFrequency[];
    neverDrawn: number[];
  };
}

export const analyticsService = {
  getFrequency: (game: string): Promise<FrequencyResponse> =>
    api.get<FrequencyResponse>(`/analytics/frequency/${game}`),
};
