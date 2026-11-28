import { useQuery } from "@tanstack/react-query";
import { gamesService } from "../services/games.service";

export function useGames() {
  return useQuery({
    queryKey: ["games"],
    queryFn: gamesService.getAll,
  });
}
