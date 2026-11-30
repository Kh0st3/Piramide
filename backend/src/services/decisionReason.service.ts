export class DecisionReasonService {

  public getReason(
    hasValue: boolean,
    drawProbability: number,
    impliedProbability: number,
    drawOdds: number,
    minDrawOdds: number
  ): string {

    if (drawOdds < minDrawOdds) {

      return `
La cuota del empate (${drawOdds})
es menor que la cuota mínima permitida
(${minDrawOdds}).
      `.trim();

    }

    if (!hasValue) {

      return `
La probabilidad calculada (${drawProbability}%)
es menor que la probabilidad implícita
(${impliedProbability.toFixed(2)}%).
      `.trim();

    }

    return `
Existe valor esperado positivo y la apuesta
cumple los criterios de la estrategia.
    `.trim();

  }

}