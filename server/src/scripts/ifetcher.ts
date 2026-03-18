import { Shift, Worker, Workplace } from "@prisma/client";

export interface IFetcher {
  getAllWorkers(): Promise<Worker[]>;
  getAllShifts(): Promise<Shift[]>;
  getAllWorkplaces(): Promise<Workplace[]>;
}
