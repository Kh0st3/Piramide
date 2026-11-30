import {
  ExpectedGoalsCalculatorService
}
from "./expectedGoalsCalculator.service";

import {
  MatchProbabilityService
}
from "./matchProbability.service";

import {
  ValueCalculatorService
}
from "./valueCalculator.service";

import {
  ProbabilityValueService
}
from "./probabilityValue.service";

async function test() {

  const xgService =
    new ExpectedGoalsCalculatorService();

  const probabilityService =
    new MatchProbabilityService();

  const valueService =
    new ValueCalculatorService();

  const probabilityValue =
    new ProbabilityValueService();

  const drawOdds = 3.60;

  const expectedGoals =

    await xgService
      .calculateExpectedGoals(

        "Miami",

        "New York City"

      );

  const probabilities =

    probabilityService
      .calculateMatchProbabilities(

        expectedGoals.homeExpectedGoals,

        expectedGoals.awayExpectedGoals

      );

  const ev =

    valueService.calculateEV(

      probabilities.draw,

      drawOdds

    );

  const hasValue =

    probabilityValue.hasValue(

      probabilities.draw,

      drawOdds

    );

  console.log({

    expectedGoals,

    probabilities,

    ev,

    hasValue

  });

}

test();
