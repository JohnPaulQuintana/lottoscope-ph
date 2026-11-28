import { useQuery } from "@tanstack/react-query";
import {
  resultsService,
  type ResultsParams,
} from "../services/results.service";

export function useResults(game: string, params: ResultsParams = {}) {
  return useQuery({
    queryKey: [
      "results",
      game,
      params.page ?? 1,
      params.limit ?? 20,
      params.from ?? "",
      params.to ?? "",
    ],
    queryFn: () => resultsService.getByGame(game, params),
    enabled: Boolean(game),
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: false,
  });
}
