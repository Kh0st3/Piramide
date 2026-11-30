export class ProbabilityValueService {

  public hasValue(
    estimatedProbability: number,
    odds: number
  ): boolean {

    const impliedProbability =
      (1 / odds) * 100;

    return (
      estimatedProbability >
      impliedProbability
    );

  }

}