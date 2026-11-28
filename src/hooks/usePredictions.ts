import { useQuery } from "@tanstack/react-query";
import { predictionsService } from "../services/predictions.service";

export function usePredictions(game: string) {
  return useQuery({
    queryKey: ["predictions", game],
    queryFn: () => predictionsService.getByGame(game),
    enabled: Boolean(game),
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: false,
  });
}
