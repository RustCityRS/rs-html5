// 858 bootstrap.bln (module 233)
import { AssetJobStatus } from './AssetJobStatus';

const ASSET_JOB_TIMEOUT = 2000;
let nextAssetJobID = 0;
interface JobStatus {
    member2834: boolean;
    member2838?: boolean;
}

export class AssetJob {
    readonly jobType: number;
    readonly messageType: number;

    priority: number;

    readonly assetJobID: number;

    status: JobStatus;
    member2378: number = -1;
    workerId: number = -1;
    member2847: number = -1;
    member2848: Array<{ destroy(): void }> | undefined;

    constructor(assetJobType: number, messageType: number, priority: number) {
        this.jobType = assetJobType;
        this.messageType = messageType;
        this.priority = priority;
        this.assetJobID = nextAssetJobID++;
        this.status = AssetJobStatus.CREATED;
    }

    getAssetJobType() {
        return this.jobType;
    }

    member2850() {
        return this.messageType;
    }

    member2851(status: JobStatus) {
        this.status = status;
        if (this.status === AssetJobStatus.member2836) {
            this.member2847 = Date.now();
        }
    }

    getStatus() {
        return this.status;
    }

    setPriority(priority: number) {
        this.priority = priority;
    }

    getPriority() {
        return this.priority;
    }

    member2853(e: number, workerId: number) {
        this.member2378 = e;
        this.workerId = workerId;
    }

    member2854() {
        return this.member2378;
    }

    member2855() {
        return this.workerId;
    }

    member2856() {
        return this.jobType;
    }

    member2857() {
        return this.assetJobID;
    }

    member2858() {
        return Date.now() - this.member2847;
    }

    member2859(d: { destroy(): void }) {
        if (this.member2848 === undefined) {
            this.member2848 = new Array(1);
            this.member2848[0] = d;
        } else {
            this.member2848.push(d);
        }
    }

    member2860() {
        if (this.member2848 !== undefined) {
            for (let d = 0; d < this.member2848.length; d++) {
                this.member2848[d].destroy();
            }
            this.member2848 = undefined;
        }
    }

    tidyup() {
        setTimeout(this.timeout.bind(this), ASSET_JOB_TIMEOUT);
    }

    timeout() {
        this.status = AssetJobStatus.TIMEOUT$0;
        this.member2860();
    }

    cancel() {
        this.status = AssetJobStatus.CANCELLED;
    }
}
