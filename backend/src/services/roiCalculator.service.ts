export class RoiCalculatorService {

  public calculate(

    totalProfit: number,

    totalInvested: number

  ): number {

    if (
      totalInvested === 0
    ) {

      return 0;

    }

    return Number(

      (
        (
          totalProfit
          /
          totalInvested
        ) * 100
      ).toFixed(2)

    );

  }

}