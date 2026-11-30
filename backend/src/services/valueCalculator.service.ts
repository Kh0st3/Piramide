export class ValueCalculatorService {

  public calculateEV(
    probability: number,
    odds: number
  ): number {

    const decimalProbability =
      probability / 100;

    const ev =
      (
        decimalProbability *
        odds
      )
      - 1;

    return Number(
      (
        ev * 100
      ).toFixed(2)
    );

  }

}