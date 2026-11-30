import { StakeCalculatorService } from "./stakeCalculator.service";

export class CycleManagerService {

    private stakeCalculator = new StakeCalculatorService();

    public calculateNextStake(
        currentMatchNumber: number,
        initialStake: number,
        accumulatedLoss: number,
        targetProfit: number,
        drawOdds: number
    ): number {

        return this.stakeCalculator.calculateStake(
            currentMatchNumber,
            initialStake,
            accumulatedLoss,
            targetProfit,
            drawOdds
        );

    }

}