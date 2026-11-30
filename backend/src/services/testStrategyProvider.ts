import { StrategyProviderService }
from "./strategyProvider.service";

async function test() {

  const provider =
    new StrategyProviderService();

  const strategy =
    await provider.getActiveStrategy();

  console.log(strategy);

}

test();