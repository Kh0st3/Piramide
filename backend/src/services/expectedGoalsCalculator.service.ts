import {
  TeamStatisticsService
}
from "./teamStatistics.service";

export class ExpectedGoalsCalculatorService {

  private teamStatistics =
    new TeamStatisticsService();

  public async calculateExpectedGoals(

    homeTeam: string,

    awayTeam: string

  ) {

    const homeStats =

      await this.teamStatistics
        .getTeamStatistics(
          homeTeam
        );

    const awayStats =

      await this.teamStatistics
        .getTeamStatistics(
          awayTeam
        );

    const leagueAverages =

      await this.teamStatistics
        .getLeagueAverages();

    const avgHomeGoals =

      Number(
        leagueAverages.avg_home_goals
      );

    const avgAwayGoals =

      Number(
        leagueAverages.avg_away_goals
      );

    const homeAttackStrength =

      Number(
        homeStats.goals_scored
      )
      /
      avgHomeGoals;

    const awayAttackStrength =

      Number(
        awayStats.goals_scored
      )
      /
      avgAwayGoals;

    const homeDefenseWeakness =

      Number(
        homeStats.goals_conceded
      )
      /
      avgAwayGoals;

    const awayDefenseWeakness =

      Number(
        awayStats.goals_conceded
      )
      /
      avgHomeGoals;

    const homeExpectedGoals =

      homeAttackStrength
      *
      awayDefenseWeakness
      *
      avgHomeGoals;

    const awayExpectedGoals =

      awayAttackStrength
      *
      homeDefenseWeakness
      *
      avgAwayGoals;

    return {

      homeTeam,

      awayTeam,

      homeExpectedGoals:
        Number(
          homeExpectedGoals.toFixed(2)
        ),

      awayExpectedGoals:
        Number(
          awayExpectedGoals.toFixed(2)
        )

    };

  }

}