export class StakeCalculatorService {

  public calculateStake(
    currentMatchNumber: number,
    initialStake: number,
    accumulatedLoss: number,
    targetProfit: number,
    drawOdds: number
  ): number {

    /**
     * Partido inicial del ciclo
     */
    if (currentMatchNumber === 1) {
      return initialStake;
    }

    if (drawOdds <= 1) {
      throw new Error(
        "La cuota debe ser mayor que 1"
      );
    }

    const stake =
      (
        accumulatedLoss +
        targetProfit
      )
      /
      (
        drawOdds - 1
      );

    const roundedStake =
      Math.ceil(stake / 1000) * 1000;

    return roundedStake;
  }

}