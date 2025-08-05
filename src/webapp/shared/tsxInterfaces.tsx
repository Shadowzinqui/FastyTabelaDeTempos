export interface ILap {
  id: string;
  lapNumber: number;
  time: number;

  idCar: ICar["id"];
  idCarFk: ICar;
}

export interface ICar {
  id: string;
  model?: string;
  imageUrl?: string;
  name: string;
}
