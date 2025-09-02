import type { IIdentificable } from "../interfaces/IIdentificable";

export class Jugador implements IIdentificable {
  readonly id: string;
  public nombre: string;
  public edad: number;
  public posicion?: string;

  constructor(id: string, nombre: string, edad: number, posicion: string) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.posicion = posicion;
  }

  get edadJugador(): number {
    return this.edad;
  }

  get nombreJugador(): string {
    return this.nombre;
  }

  get posicionJugador(): string | undefined {
    return this.posicion;
  }

  public toString(): string {
    if (this.posicion) {
      return `${this.id}: ${this.nombre} (Edad: ${this.edad}, Posición: ${this.posicion})`;
    }
    return `${this.id}: ${this.nombre} (Edad: ${this.edad})`;
  }
}
