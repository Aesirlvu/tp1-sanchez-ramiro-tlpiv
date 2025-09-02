import type { ICompetidor } from "../interfaces/ICompetidor";
import type { Jugador } from "./Jugador";

export class Equipo implements ICompetidor {
  readonly id: string;
  public nombre: string;
  public integrantes: Jugador[];

  constructor(id: string, nombre: string, integrantes: Jugador[]) {
    this.id = id;
    this.nombre = nombre;
    this.integrantes = integrantes;
  }

  get cantidad(): number {
    return this.integrantes.length;
  }

  public agregarJugador(jugador: Jugador): void {
    this.integrantes.push(jugador);
  }

  public listarIntegrantes(): string[] {
    return this.integrantes.map((jugador) => jugador.nombre);
  }

  public toString(): string {
    return `Equipo: ${this.nombre}, \nIntegrantes: ${this.integrantes
      .map(
        (j) =>
          `\n${j.nombreJugador} (${j.edadJugador} años, ${j.posicionJugador})`
      )
      .join(", ")}`;
  }
}
