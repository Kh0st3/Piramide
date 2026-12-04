export class DrawdownCalculatorService {

  public calculate(

    peakBalance: number,

    currentBalance: number

  ): number {

    if (
      peakBalance === 0
    ) {

      return 0;

    }

    return Number(

      (
        (
          (
            peakBalance -
            currentBalance
          )
          /
          peakBalance
        ) * 100
      ).toFixed(2)

    );

  }

}
