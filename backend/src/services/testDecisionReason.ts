import {
  DecisionReasonService
}
from "./decisionReason.service";

const service =
  new DecisionReasonService();

const reason =
  service.getReason(

    false,

    26.5,

    27.78,

    3.60,

    3.20

  );

console.log(reason);
