export class ProfitFactorService {

  public calculate(

    grossProfit: number,

    grossLoss: number

  ): number {

    if (
      grossLoss === 0
    ) {

      return 0;

    }

    return Number(

      (
        grossProfit
        /
        grossLoss
      ).toFixed(2)

    );

  }

}