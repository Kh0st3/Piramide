SELECT
  COUNT(DISTINCT home_team) AS home_teams,
  COUNT(DISTINCT away_team) AS away_teams
FROM historical_matches;