import {
  AutomaticPredictionService
}
from "./automaticPrediction.service";

async function test() {

  const service =

    new AutomaticPredictionService();

  const prediction =

    await service.generatePrediction(

      "Miami",

      "New York City"

    );

  console.log(
    prediction
  );

}

test();