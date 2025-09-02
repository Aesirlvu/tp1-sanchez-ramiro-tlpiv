import { Equipo } from "./models/Equipo";
import { Futbol } from "./models/Futbol";
import { Jugador } from "./models/Jugador";
import { Partido } from "./models/Partido";
import { Torneo } from "./models/Torneo";

const futbol = new Futbol("fut", "Fútbol");

console.log("Deportes creados:");
console.log(futbol.toString());
console.log();

// Jugadores del Barcelona FC (11 titulares)
const DEL_RL = new Jugador("fcb1", "Robert Lewandowski", 36, "Delantero");
const DEL_FL = new Jugador("fcb2", "Ferran Torres", 25, "Delantero");
const DEF_KC = new Jugador("fcb3", "Koundé", 26, "Defensor");
const MED_PD = new Jugador("fcb4", "Pedri González", 22, "Mediocampista");
const MED_GV = new Jugador("fcb5", "Gavi Páez", 21, "Mediocampista");
const DEF_AR = new Jugador("fcb6", "Alejandro Balde", 22, "Defensor");
const DEF_JC = new Jugador("fcb7", "João Cancelo", 31, "Defensor");
const MED_FD = new Jugador("fcb8", "Frenkie de Jong", 28, "Mediocampista");
const DEL_LY = new Jugador("fcb9", "Lamine Yamal", 18, "Delantero");
const ARQ_IM = new Jugador("fcb10", "Iñaki Peña", 26, "Arquero");
const MED_IL = new Jugador("fcb11", "Ilkay Gündogan", 34, "Mediocampista");

// Equipo Barcelona FC
const equipoFutbol1 = new Equipo("FCB", "Barcelona FC", [
  DEL_RL,
  DEL_FL,
  DEF_KC,
  MED_PD,
  MED_GV,
  DEF_AR,
  DEF_JC,
  MED_FD,
  DEL_LY,
  ARQ_IM,
  MED_IL,
]);

// Jugadores del Real Madrid (11 titulares)
const ARQ_TC = new Jugador("rm1", "Thibaut Courtois", 32, "Arquero");
const DEF_RD = new Jugador("rm2", "Antonio Rüdiger", 31, "Defensor");
const DEFAM_DM = new Jugador("rm3", "David Alaba", 32, "Defensor");
const DEF_FR = new Jugador("rm4", "Ferland Mendy", 29, "Defensor");
const DEF_CV = new Jugador("rm5", "Carvajal", 33, "Defensor");

const MED_JB = new Jugador("rm6", "Jude Bellingham", 21, "Mediocampista");
const MED_TC = new Jugador("rm7", "Toni Kroos", 35, "Mediocampista");
const MED_CL = new Jugador("rm8", "Camavinga", 22, "Mediocampista");
const MED_FLV = new Jugador("rm9", "Fede Valverde", 26, "Mediocampista");

const DEL_VJR = new Jugador("rm10", "Vinícius Jr.", 23, "Delantero");
const DEL_RJ = new Jugador("rm11", "Rodrygo Goes", 24, "Delantero");

const equipoFutbol2 = new Equipo("RM", "Real Madrid", [
  ARQ_TC,
  DEF_RD,
  DEFAM_DM,
  DEF_FR,
  DEF_CV,
  MED_JB,
  MED_TC,
  MED_CL,
  MED_FLV,
  DEL_VJR,
  DEL_RJ,
]);

console.log("Equipos creados:");
console.log(equipoFutbol1.toString());
console.log(equipoFutbol2.toString());
console.log();

console.log("=== VALIDACIÓN DE CUPOS ===");
console.log(
  `Barcelona FC válido para Fútbol: ${
    futbol.validar(equipoFutbol1) ? "Sí" : "No"
  }`
);
console.log(
  `Real Madrid válido para Fútbol: ${
    futbol.validar(equipoFutbol2) ? "Sí" : "No"
  }`
);

console.log("=== CREACIÓN DE PARTIDOS ===");
const partidoFutbol = new Partido(equipoFutbol1, equipoFutbol2, futbol);

console.log("Partidos creados:");
console.log(partidoFutbol.toString());
console.log();

console.log("=== RESULTADO ANTES DE JUGAR ===");
console.log(`Resultado: ${partidoFutbol.toString()}`);
console.log();

console.log("=== JUGANDO PARTIDO ===");
partidoFutbol.jugar();

console.log("Partido jugado.");
console.log();

console.log("=== RESULTADO DESPUÉS DE JUGAR ===");
console.log(`Resultado: ${partidoFutbol.toString()}`);
console.log();

console.log("=== CREACIÓN DE TORNEO ===");
const torneo = new Torneo("torneo1", "Torneo Internacional");
torneo.programarPartido(partidoFutbol);

console.log(torneo.toString());
console.log("Partidos en el torneo:");
torneo.listarPartidos().forEach((p) => console.log(`- ${p.toString()}`));
console.log();

console.log("=== BÚSQUEDA DE PARTIDO ===");
const partidoBuscado = torneo.buscarPartido("FCB-vs-RM");
if (partidoBuscado) {
  console.log(`Partido encontrado: ${partidoBuscado.toString()}`);
} else {
  console.log("Partido no encontrado.");
}
console.log();
