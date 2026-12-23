// 858 bootstrap.beq (module 657)
import type { AssetJob2 } from './AssetJob2';
import type { TextureAtlasesInfo } from '../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';

export class AssetWorkerBase {
    readonly workerId: number;

    activeJobs: number = 0;

    readonly capacity: number;

    constructor(workerId: number, capacity: number) {
        this.workerId = workerId;
        this.capacity = capacity;
    }

    getActiveJobCount() {
        return this.activeJobs;
    }

    getCapacity() {
        return this.capacity;
    }

    member9668(b: AssetJob2) {
        this.activeJobs++;
        b.member4218();
    }

    member9669<Result extends object>(d: AssetJob2<Result>, c: number, b?: Result) {
        this.activeJobs--;
        d.member4219(c, b);
    }

    service() {
        throw new Error('991 ');
    }

    member2605(message: ArrayLike<number>): TextureAtlasesInfo | void {
        throw new Error('992 ');
    }
}
