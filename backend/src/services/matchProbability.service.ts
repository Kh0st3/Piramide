import { PoissonEngineService }
from "./poissonEngine.service";

export class MatchProbabilityService {

  private poisson =
    new PoissonEngineService();

  /**
   * Probabilidad de empate
   */
  public calculateDrawProbability(
    homeExpectedGoals: number,
    awayExpectedGoals: number
  ): number {

    let drawProbability = 0;

    for (
      let goals = 0;
      goals <= 10;
      goals++
    ) {

      const homeProbability =
        this.poisson.poisson(
          homeExpectedGoals,
          goals
        );

      const awayProbability =
        this.poisson.poisson(
          awayExpectedGoals,
          goals
        );

      drawProbability +=
        (
          homeProbability *
          awayProbability
        );

    }

    return Number(
      (
        drawProbability * 100
      ).toFixed(2)
    );

  }

  /**
   * Probabilidades completas
   */
  public calculateMatchProbabilities(
    homeExpectedGoals: number,
    awayExpectedGoals: number
  ) {

    let homeWin = 0;
    let draw = 0;
    let awayWin = 0;

    for (
      let homeGoals = 0;
      homeGoals <= 10;
      homeGoals++
    ) {

      for (
        let awayGoals = 0;
        awayGoals <= 10;
        awayGoals++
      ) {

        const homeProbability =
          this.poisson.poisson(
            homeExpectedGoals,
            homeGoals
          );

        const awayProbability =
          this.poisson.poisson(
            awayExpectedGoals,
            awayGoals
          );

        const probability =
          homeProbability *
          awayProbability;

        if (
          homeGoals >
          awayGoals
        ) {

          homeWin +=
            probability;

        }
        else if (
          homeGoals ===
          awayGoals
        ) {

          draw +=
            probability;

        }
        else {

          awayWin +=
            probability;

        }

      }

    }

    return {

      homeWin:
        Number(
          (
            homeWin * 100
          ).toFixed(2)
        ),

      draw:
        Number(
          (
            draw * 100
          ).toFixed(2)
        ),

      awayWin:
        Number(
          (
            awayWin * 100
          ).toFixed(2)
        )

    };

  }

}