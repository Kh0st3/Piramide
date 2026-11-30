import { OddsProviderService } from "./oddsProvider.service";

async function test() {

    const provider = new OddsProviderService();

    const odds = await provider.getOddsByMatchId(1);

    console.log(odds);
}

test();