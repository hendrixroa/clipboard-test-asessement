import { Shift } from "@prisma/client";

import { TOP_N } from "./constants";
import { Fetcher } from "./fetcher";
import { IFetcher } from "./ifetcher";
import { ShiftCount } from "./types";

export abstract class Top {
  protected readonly fetcher: IFetcher;

  constructor() {
    this.fetcher = new Fetcher();
  }

  protected getTopN(shipsPerWorker: ShiftCount[]) {
    const sorted = shipsPerWorker.sort((shiftA, shiftB) => shiftB.shifts - shiftA.shifts);
    return sorted.slice(0, TOP_N);
  }

  protected async getShiftAssociatedWithWorkers(): Promise<Shift[]> {
    const shifts = await this.fetcher.getAllShifts();
    return shifts.filter(shift => shift.workerId !== null);
  }
}
