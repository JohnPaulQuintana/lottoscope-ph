
import { useQuery } from "@tanstack/react-query";
import { analyticsService } from "../services/analytics.service";

export function useFrequency(game: string) {
  return useQuery({
    queryKey: ["analytics", "frequency", game],
    queryFn: () => analyticsService.getFrequency(game),
    enabled: Boolean(game),
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: false,
  });
}
