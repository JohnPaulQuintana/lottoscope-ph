import { api } from "../lib/api";

export interface LottoGame {
  key: string;
  name: string;
  slug: string;
  type: "combination" | "digit";
  pickCount: number | null;
  minNumber: number | null;
  maxNumber: number | null;
  digitCount: number | null;
}

export interface GamesResponse {
  success: boolean;
  data: {
    totalGames: number;
    games: LottoGame[];
  };
}

export const gamesService = {
  getAll: () => api.get<GamesResponse>("/games"),
};
