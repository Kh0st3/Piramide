export class PoissonEngineService {

  public factorial(
    n: number
  ): number {

    if (n <= 1) {
      return 1;
    }

    return n *
      this.factorial(
        n - 1
      );

  }

  public poisson(
    lambda: number,
    goals: number
  ): number {

    const result =

      (
        Math.pow(
          lambda,
          goals
        )
        *
        Math.exp(
          -lambda
        )
      )

      /

      this.factorial(
        goals
      );

    return result;

  }

}