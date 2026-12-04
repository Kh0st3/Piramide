import {
  ProfitFactorService
}
from "./profitFactor.service";

const service =
  new ProfitFactorService();

const profitFactor =

  service.calculate(

    15000,

    10000

  );

console.log({

    profitFactor

});
