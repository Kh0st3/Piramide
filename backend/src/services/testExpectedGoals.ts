import {
  ExpectedGoalsCalculatorService
}
from "./expectedGoalsCalculator.service";

async function test() {

  const service =

    new ExpectedGoalsCalculatorService();

  const result =

    await service.calculateExpectedGoals(

      "Miami",

      "New York City"

    );

  console.log(
    result
  );

}

test();
