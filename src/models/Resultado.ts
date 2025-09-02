export class Resultado {
  puntosLocal: number;
  puntosVisitante: number;

  constructor(puntosLocal: number, puntosVisitante: number) {
    this.puntosLocal = puntosLocal;
    this.puntosVisitante = puntosVisitante;
  }

  toString(): string {
    return `${this.puntosLocal} - ${this.puntosVisitante}`;
  }
}
