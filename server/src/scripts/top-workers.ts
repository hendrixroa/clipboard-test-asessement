import { Shift, Worker } from "@prisma/client";

import { WorkerStatus } from "../modules/workers/workers.schemas";
import { Top } from "./top";
import { ShiftCount } from "./types";

export class TopWorker extends Top {

  private async getActiveWorkers(): Promise<Worker[]> {
    const workers = await this.fetcher.getAllWorkers();
    return workers.filter(worker => worker.status === WorkerStatus.ACTIVE);
  }

  private countShitsPerWorker(workers: Worker[], shifts: Shift[]): ShiftCount[] {
    const result: ShiftCount[] = [];
    for (const worker of workers) {
      const appearances = shifts.filter(shift => shift.workerId === worker.id);
      result.push({ name: worker.name, shifts: appearances.length });
    }
    return result;
  }

  async init() {
    const workers = await this.getActiveWorkers();
    const shifts = await this.getShiftAssociatedWithWorkers();
    const result = this.countShitsPerWorker(workers, shifts);
    const topN = this.getTopN(result);
    console.log(JSON.stringify(topN));
  }
}

new TopWorker().init();
