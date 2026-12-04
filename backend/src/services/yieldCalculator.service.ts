export class YieldCalculatorService {

  public calculate(

    totalProfit: number,

    totalStaked: number

  ): number {

    if (
      totalStaked === 0
    ) {

      return 0;

    }

    return Number(

      (
        (
          totalProfit
          /
          totalStaked
        ) * 100
      ).toFixed(2)

    );

  }

}