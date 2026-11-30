import {
  HistoricalMatchesImporter
}
from "./historicalMatchesImporter";

async function test() {

  const importer =
    new HistoricalMatchesImporter();

  const imported =

    await importer.importFile(
      "mls-2025-UTC.xlsx"
    );

  console.log(
    "Partidos importados:",
    imported
  );

}

test();
