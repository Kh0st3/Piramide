export class RecommendationEngineService {

  public shouldBetDraw(
    drawOdds: number,
    drawProbability: number,
    minDrawOdds: number
  ): boolean {

    if (
      drawOdds < minDrawOdds
    ) {
      return false;
    }

    if (
      drawProbability <= 0
    ) {
      return false;
    }

    return true;

  }

}