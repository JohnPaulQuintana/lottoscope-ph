
import { api } from "../lib/api";

export interface DrawResult {
  game: string;
  slug: string;
  name: string;
  type: "combination" | "digit";
  date: string;
  time: string;
  numbers: (number | string)[];
  jackpot: number | null;
  winners: number | null;
  source: string;
  verified: boolean;
}

export interface ResultsResponse {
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
    summary: {
      totalDraws: number;
      returned: number;
    };
    pagination: {
      page: number;
      limit: number;
      totalRecords: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
    filters: {
      from: string | null;
      to: string | null;
    };
    draws: DrawResult[];
  };
}

export interface ResultsParams {
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
}

export const resultsService = {
  getByGame: (
    game: string,
    params: ResultsParams = {},
  ): Promise<ResultsResponse> => {
    const query = new URLSearchParams();

    if (params.page !== undefined) {
      query.set("page", String(params.page));
    }

    if (params.limit !== undefined) {
      query.set("limit", String(params.limit));
    }

    if (params.from) {
      query.set("from", params.from);
    }

    if (params.to) {
      query.set("to", params.to);
    }

    const queryString = query.toString();

    return api.get<ResultsResponse>(
      `/results/${game}${queryString ? `?${queryString}` : ""}`,
    );
  },
};
