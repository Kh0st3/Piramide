ProyectoProbabilidadesDeportes
Sistema de análisis estadístico y recomendación de apuestas deportivas orientado inicialmente a la MLS.

El objetivo principal es identificar oportunidades de valor en el mercado de empate mediante modelos probabilísticos, Expected Goals (xG), distribución de Poisson, análisis de valor esperado (EV) y gestión de stake.

Arquitectura General
Historical Matches
        ↓
Team Statistics
        ↓
Expected Goals (xG)
        ↓
Poisson Engine
        ↓
Predictions
        ↓
Value Analysis
        ↓
Recommendation Engine
        ↓
Stake Calculator
Stack Tecnológico
Frontend
React
TypeScript
Vite
Backend
Node.js
Express
TypeScript
Base de Datos
PostgreSQL
Librerías
pg
xlsx
nodemon
ts-node
Estructura del Proyecto
backend
│
├── src
│   │
│   ├── controllers
│   ├── routes
│   ├── database
│   ├── services
│   ├── importers
│   └── server.ts
│
├── package.json
└── tsconfig.json

frontend
│
├── src
└── package.json
Base de Datos
Tablas principales
users
Almacena usuarios del sistema.

matches
Partidos actuales.

odds
Cuotas de apuestas.

predictions
Probabilidades calculadas.

strategy_rules
Configuración de estrategias.

betting_cycles
Gestión de ciclos de apuestas.

bets
Histórico de apuestas.

historical_matches
Histórico de partidos MLS.

Módulos Implementados
HistoricalMatchesImporter
Importa partidos históricos desde Excel.

Fuente actual:

MLS 2025
TeamStatisticsService
Calcula:

Partidos jugados
Goles anotados
Goles recibidos
Frecuencia de empates
Promedios local/visitante
ExpectedGoalsCalculator
Calcula:

xG Local
xG Visitante
a partir de estadísticas históricas.

PoissonEngine
Calcula distribuciones de goles.

Métodos:

factorial()
poisson()
MatchProbabilityService
Calcula:

Probabilidad Local
Probabilidad Empate
Probabilidad Visitante
PredictionGenerator
Genera predicciones automáticas.

ValueCalculator
Calcula:

EV = (Probabilidad × Cuota) - 1
ProbabilityValueService
Compara:

Probabilidad calculada
vs
Probabilidad implícita
RecommendationEngine
Genera:

shouldBet
hasValue
reason
StakeCalculator
Calcula el stake siguiendo la estrategia definida.

Reglas actuales:

Apuesta inicial
Utilidad objetivo
Recuperación de pérdidas
Redondeo a múltiplos de $1.000
Estrategia de Empates
Variables principales:

Apuesta inicial:
$20.000

Utilidad objetivo:
$5.000

Partidos máximos:
20

Cuota mínima:
3.20
La fórmula actual de apuesta es:

Stake =
(Pérdida acumulada + Utilidad objetivo)
/
(Cuota - 1)
Estado Actual
Infraestructura
✅ Completa

Base de Datos
✅ Completa

Stake Engine
✅ Completo

EV Engine
✅ Completo

Recommendation Engine
✅ Completo

Historical Importer
✅ Completo

Team Statistics
✅ Completo

Expected Goals
✅ Completo

Poisson Engine
✅ Completo

Roadmap
Fase 2
Modelos
Poisson avanzado
Poisson Bivariada
Expected Goals mejorado
Monte Carlo
ELO Rating
Automatización
Playwright
Integración Wplay
Extracción automática de cuotas
Backtesting
ROI
Yield
Drawdown
Hit Rate
Autor
Ricardo Caseres

Proyecto privado de análisis estadístico aplicado a apuestas deportivas.
