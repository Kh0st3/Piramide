import {
  BankrollTrackerService
}
from "./bankrollTracker.service";

const bankroll =
  new BankrollTrackerService(
    100000
  );

bankroll.addProfit(
  5000
);

bankroll.addLoss(
  2000
);

console.log({

  bankroll:
    bankroll.getCurrentBankroll()

});