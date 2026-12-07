export class BankrollTrackerService {

  private bankroll: number;

  constructor(
    initialBankroll: number
  ) {

    this.bankroll =
      initialBankroll;

  }

  public addProfit(
    amount: number
  ) {

    this.bankroll += amount;

  }

  public addLoss(
    amount: number
  ) {

    this.bankroll -= amount;

  }

  public getCurrentBankroll() {

    return this.bankroll;

  }

}