import { Deporte } from "./Deporte";
import type { Equipo } from "./Equipo";

export class Basquet extends Deporte {
  maxJugadores: number;
  duracionPartido: number;

  constructor(
    id: string,
    name: string,
    maxJugadores: number = 5,
    duracionPartido: number = 40
  ) {
    super(id, name, maxJugadores, duracionPartido);
    this.maxJugadores = maxJugadores;
    this.duracionPartido = duracionPartido;
  }

  validar(equipo: Equipo): boolean {
    return equipo.cantidad === this.maxJugadores;
  }
}
