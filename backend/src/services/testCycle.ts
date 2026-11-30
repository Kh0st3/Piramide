import { CycleManagerService } from "./cycleManager.service";

const cycleManager = new CycleManagerService();

const stake = cycleManager.calculateNextStake(

    1,

    20000,

    0,

    5000,

    3.60

  );

console.log(
  "Stake del próximo partido:",
  stake
);
