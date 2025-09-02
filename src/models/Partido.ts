import type { IIdentificable } from "../interfaces/IIdentificable";
import type { Basquet } from "./Basquet";
import type { Equipo } from "./Equipo";
import type { Futbol } from "./Futbol";
import { Resultado } from "./Resultado";

export class Partido implements IIdentificable {
  readonly id: string;
  public name: string;
  private equipoLocal: Equipo;
  private equipoVisitante: Equipo;
  private deporte: Futbol | Basquet;
  private resultado: Resultado | null;

  constructor(
    equipoLocal: Equipo,
    equipoVisitante: Equipo,
    deporte: Futbol | Basquet
  ) {
    if (equipoLocal.id === equipoVisitante.id) {
      console.log("El equipo local no puede ser el mismo que el visitante");
      return;
    }
    this.id = `${equipoLocal.id}-vs-${equipoVisitante.id}`;
    this.name = `${equipoLocal.nombre} vs ${equipoVisitante.nombre}`;
    this.equipoLocal = equipoLocal;
    this.equipoVisitante = equipoVisitante;
    this.deporte = deporte;
    this.resultado = null;
  }

  validarEquipos(): boolean {
    return (
      this.deporte.validar(this.equipoLocal) &&
      this.deporte.validar(this.equipoVisitante)
    );
  }

  jugar(): void {
    if (this.validarEquipos()) {
      const puntosLocal = Math.floor(Math.random() * 5);
      const puntosVisitante = Math.floor(Math.random() * 5);
      this.resultado = new Resultado(puntosLocal, puntosVisitante);
    }
  }

  toString(): string {
    return `${this.name} - Deporte: ${this.deporte.nombre} - Resultado: ${
      this.resultado ? this.resultado.toString() : "Pendiente"
    }`;
  }
}
