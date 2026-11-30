import { StakeCalculatorService }
from "./stakeCalculator.service";

const calculator = new StakeCalculatorService();

const stake = calculator.calculateStake(
    1,
    20000,
    0,
    5000,
    3.60
  );

console.log(
  "Stake calculado:",
  stake
);