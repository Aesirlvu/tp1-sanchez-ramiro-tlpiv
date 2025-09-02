import type { IIdentificable } from "../interfaces/IIdentificable";
import type { Partido } from "./Partido";

export class Torneo implements IIdentificable {
  readonly id: string;
  public name: string;
  private partidos: Partido[];

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.partidos = [];
  }

  public programarPartido(partido: Partido): void {
    if (this.partidos.find((p) => p.id === partido.id)) {
      console.log(`El partido ${partido.id} ya está programado en el torneo`);
      return;
    }
    this.partidos.push(partido);
  }

  public listarPartidos(): Partido[] {
    return [...this.partidos];
  }

  public buscarPartido(id: string): Partido | undefined {
    return this.partidos.find((partido) => partido.id === id);
  }

  public toString(): string {
    return `Torneo: ${this.name} (${this.partidos.length} partidos programados)`;
  }
}
