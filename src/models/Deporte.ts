import type { IIdentificable } from "../interfaces/IIdentificable";
import type { Equipo } from "./Equipo";

export abstract class Deporte implements IIdentificable {
  readonly id: string;
  nombre: string;
  maxJugadores: number;
  duracionPartido: number;

  constructor(
    id: string,
    nombre: string,
    maxJugadores: number,
    duracionPartido: number
  ) {
    this.id = id;
    this.nombre = nombre;
    this.maxJugadores = maxJugadores;
    this.duracionPartido = duracionPartido;
  }

  abstract validar(equipo: Equipo): boolean;

  toString(): string {
    return `${this.nombre} - Max Jugadores: ${this.maxJugadores} - Duración del Partido: ${this.duracionPartido} minutos`;
  }
}
