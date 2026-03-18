import { Shift, Workplace } from "@prisma/client";

import { WorkplaceStatus } from "../modules/workplaces/workplaces.schemas";
import { Top } from "./top";
import { ShiftCount } from "./types";

export class TopWorkplace extends Top {

  async getActiveWorkplaces(): Promise<Workplace[]> {
    const workplaces = await this.fetcher.getAllWorkplaces();
    return workplaces.filter(workplace => workplace.status === WorkplaceStatus.ACTIVE);
  }

  private countShitsPerWorkplaces(workplaces: Workplace[], shifts: Shift[]): ShiftCount[] {
    const result: ShiftCount[] = [];
    for (const workplace of workplaces) {
      const appearances = shifts.filter(shift => shift.workplaceId === workplace.id);
      result.push({ name: workplace.name, shifts: appearances.length });
    }
    return result;
  }

  async init() {
    const workplaces = await this.getActiveWorkplaces();
    const shifts = await this.getShiftAssociatedWithWorkers();
    const result = this.countShitsPerWorkplaces(workplaces, shifts);
    const topN = this.getTopN(result);
    console.log(JSON.stringify(topN));
  }
}

new TopWorkplace().init();
