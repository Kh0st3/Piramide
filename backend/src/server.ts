import express from "express";
import cors from "cors";

import usersRoutes from "./routes/users.routes";
import matchesRoutes from "./routes/matches.routes";
import oddsRoutes from "./routes/odds.routes";

import predictionsRoutes from "./routes/predictions.routes";

import strategyRulesRoutes from "./routes/strategyRules.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("RUTA RAIZ FUNCIONA");
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    application: "ProyectoProbabilidadesDeportes"
  });
});

app.use("/api/users", usersRoutes);

app.use("/api/matches", matchesRoutes);

app.use("/api/odds", oddsRoutes);

app.use("/api/predictions", predictionsRoutes);

app.use("/api/strategy-rules", strategyRulesRoutes);

app.listen(4000, () => {
  console.log(
    "Servidor ejecutándose en puerto 4000"
  );
});