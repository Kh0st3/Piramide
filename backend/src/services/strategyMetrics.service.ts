export class StrategyMetricsService {

  public calculateROI(

    initialBankroll: number,

    finalBankroll: number

  ): number {

    return Number(

      (
        (
          (
            finalBankroll -
            initialBankroll
          )
          /
          initialBankroll
        ) * 100
      ).toFixed(2)

    );

  }

}