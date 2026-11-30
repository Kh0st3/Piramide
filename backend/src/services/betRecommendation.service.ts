import {
  RecommendationEngineV2Service
} from "./recommendationEngineV2.service";

import {
  BettingEngineV2Service
} from "./bettingEngineV2.service";

import {
  DecisionReasonService
} from "./decisionReason.service";

import {
  ValueCalculatorService
} from "./valueCalculator.service";

export class BetRecommendationService {

  private recommendationEngine =
    new RecommendationEngineV2Service();

  private bettingEngine =
    new BettingEngineV2Service();

  private decisionReason =
    new DecisionReasonService();

  private valueCalculator =
    new ValueCalculatorService();

  public async generate(
    matchId: number
  ) {

    const recommendation =
      await this.recommendationEngine
        .analyzeMatch(matchId);

    const betting =
      await this.bettingEngine
        .generateRecommendation(
          recommendation.drawOdds
        );

    const impliedProbability =
      (1 / recommendation.drawOdds) * 100;

    const ev =
      this.valueCalculator.calculateEV(
        recommendation.drawProbability,
        recommendation.drawOdds
      );

    const reason =
      this.decisionReason.getReason(
        recommendation.hasValue,
        recommendation.drawProbability,
        impliedProbability,
        recommendation.drawOdds,
        3.20
      );

    return {

      matchId,

      drawOdds:
        recommendation.drawOdds,

      drawProbability:
        recommendation.drawProbability,

      impliedProbability:
        Number(
          impliedProbability.toFixed(2)
        ),

      ev,

      hasValue:
        recommendation.hasValue,

      shouldBet:
        recommendation.shouldBet,

      stake:
        betting.stake,

      reason

    };

  }

}