import { CycleProviderService }
from "./cycleProvider.service";

async function test() {

  const provider =
    new CycleProviderService();

  const cycle =
    await provider.getActiveCycle();

  console.log(cycle);

}

test();