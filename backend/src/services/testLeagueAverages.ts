import {
  TeamStatisticsService
}
from "./teamStatistics.service";

async function test() {

  const service =
    new TeamStatisticsService();

  const averages =
    await service.getLeagueAverages();

  console.log(averages);

}

test();