import { OddsProviderService }
from "./oddsProvider.service";

import { PredictionsProviderService }
from "./predictionsProvider.service";

import { StrategyProviderService }
from "./strategyProvider.service";

import { ProbabilityValueService }
from "./probabilityValue.service";

export class RecommendationEngineV2Service {

  private oddsProvider =
    new OddsProviderService();

  private predictionProvider =
    new PredictionsProviderService();

  private strategyProvider =
    new StrategyProviderService();

  private valueService =
    new ProbabilityValueService();

  public async analyzeMatch(
    matchId: number
  ) {

    const odds =
      await this.oddsProvider
        .getOddsByMatchId(matchId);

    const prediction =
      await this.predictionProvider
        .getPredictionByMatchId(matchId);

    const strategy =
      await this.strategyProvider
        .getActiveStrategy();

    const drawOdds =
      Number(
        odds.draw_odds
      );

    const drawProbability =
      Number(
        prediction.draw_probability
      );

    const hasValue =
      this.valueService.hasValue(
        drawProbability,
        drawOdds
      );

    const shouldBet =
      hasValue &&
      drawOdds >=
      Number(
        strategy.min_draw_odds
      );

    return {

      matchId,

      drawOdds,

      drawProbability,

      hasValue,

      shouldBet

    };

  }

}
