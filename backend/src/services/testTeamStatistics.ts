import {
  TeamStatisticsService
}
from "./teamStatistics.service";

async function test() {

  const service =
    new TeamStatisticsService();

  const statistics =

    await service.getTeamStatistics(
      "Miami"
    );

  console.log(
    statistics
  );

}

test();