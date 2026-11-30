import { StrategyProviderService }
from "./strategyProvider.service";

import { CycleProviderService }
from "./cycleProvider.service";

import { StakeCalculatorService }
from "./stakeCalculator.service";

export class BettingEngineV2Service {

  private strategyProvider =
    new StrategyProviderService();

  private cycleProvider =
    new CycleProviderService();

  private stakeCalculator =
    new StakeCalculatorService();

  public async generateRecommendation(
    drawOdds: number
  ) {

    const strategy =
      await this.strategyProvider
        .getActiveStrategy();

    const cycle =
      await this.cycleProvider
        .getActiveCycle();

    const stake =
      this.stakeCalculator.calculateStake(

    Number(
      cycle.current_match_number
    ),

    Number(
      strategy.initial_stake
    ),

    Number(
      cycle.accumulated_loss
    ),

    Number(
      strategy.target_profit
    ),

    drawOdds

  );

    return {

      strategy_name:
        strategy.strategy_name,

      cycle_number:
        cycle.cycle_number,

      current_match_number:
        cycle.current_match_number,

      draw_odds:
        drawOdds,

      stake

    };

  }

}