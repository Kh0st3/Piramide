import {
  StrategyMetricsService
}
from "./strategyMetrics.service";

const service =
  new StrategyMetricsService();

const roi =

  service.calculateROI(

    1000000,

    995000

  );

console.log({

  roi

});