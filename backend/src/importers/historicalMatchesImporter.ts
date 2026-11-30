import * as XLSX from "xlsx";
import { pool } from "../database/db";

export class HistoricalMatchesImporter {

  public async importFile(
    filePath: string
  ) {

    const workbook =
      XLSX.readFile(filePath);

    const sheet =
      workbook.Sheets[
        workbook.SheetNames[0]
      ];

    const rows =
      XLSX.utils.sheet_to_json(
        sheet
      );

    let imported = 0;

    for (const row of rows as any[]) {

      const result =
        String(
          row["Result"] || ""
        );

      if (
        !result.includes("-")
      ) {
        continue;
      }

      const [
        homeGoals,
        awayGoals
      ] =
        result
          .split("-")
          .map(
            value =>
              Number(
                value.trim()
              )
          );

      const insertResult =
        await pool.query(

          `
          INSERT INTO historical_matches
          (
            source_match_number,
            round_number,
            match_date,
            location,
            home_team,
            away_team,
            home_goals,
            away_goals,
            result_text
          )
          VALUES
          (
            $1,$2,$3,$4,$5,$6,$7,$8,$9
          )
          ON CONFLICT
          (
            source_match_number,
            home_team,
            away_team
          )
          DO NOTHING
          `,

          [
            row["Match Number"],

            row["Round Number"],

            row["Date"],

            row["Location"],

            row["Home Team"],

            row["Away Team"],

            homeGoals,

            awayGoals,

            result
          ]

        );

      if (
        insertResult.rowCount === 1
      ) {

        imported++;

      }

    }

    return imported;

  }

}