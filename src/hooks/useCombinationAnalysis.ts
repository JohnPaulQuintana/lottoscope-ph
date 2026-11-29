import { useMutation } from "@tanstack/react-query";

import {
  analyzeCombination,
//   type AnalyzeCombinationRequest,
  type AnalyzeCombinationResponse,
} from "../services/combination-analysis.service";

interface CombinationAnalysisVariables {
  game: string;
  combination: number[];
}

export function useCombinationAnalysis() {
  return useMutation<
    AnalyzeCombinationResponse,
    Error,
    CombinationAnalysisVariables
  >({
    mutationFn: ({ game, combination }) =>
      analyzeCombination(game, combination),
  });
}
