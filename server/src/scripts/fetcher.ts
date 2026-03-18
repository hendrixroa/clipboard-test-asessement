import { Shift, Worker, Workplace } from "@prisma/client";

import { IFetcher } from "./ifetcher";

export class Fetcher implements IFetcher {
  private BASE_URL = "http://localhost:3000"

  async getAllWorkers(): Promise<Worker[]> {
    const workers = await this.getAllData("workers");
    return workers as Worker[];
  }

  async getAllShifts(): Promise<Shift[]> {
    const shifts = await this.getAllData("shifts");
    return shifts as Shift[];
  }

  async getAllWorkplaces(): Promise<Workplace[]> {
    const workplaces = await this.getAllData("workplaces");
    return workplaces as Workplace[];
  }

  private async getAllData(endpoint: string): Promise<unknown[]> {
    let startPage = 0;
    let nextLink = `${this.BASE_URL}/${endpoint}?page=${startPage}`;
    let arrayResult: unknown[] = [];

    while (nextLink) {
      const result = await fetch(nextLink);
      const resultJson = await result.json();
      arrayResult = arrayResult.concat(resultJson.data);

      startPage++;
      nextLink = resultJson.links.next;
    }
    return arrayResult;
  }
}
