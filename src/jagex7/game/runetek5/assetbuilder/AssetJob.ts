// 858 bootstrap.bln (module 233)
import { AssetJobStatus } from './AssetJobStatus';

const ASSET_JOB_TIMEOUT = 2000;
let nextAssetJobID = 0;
interface JobStatus {
    completed: boolean;
    successful?: boolean;
}

export class AssetJob {
    readonly jobType: number;
    readonly messageType: number;

    priority: number;

    readonly assetJobID: number;

    status: JobStatus;
    threadIndex: number = -1;
    workerId: number = -1;
    startTime: number = -1;
    resources: Array<{ destroy(): void }> | undefined;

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

    getMessageType() {
        return this.messageType;
    }

    setStatus(status: JobStatus) {
        this.status = status;
        if (this.status === AssetJobStatus.RUNNING) {
            this.startTime = Date.now();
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

    assignWorker(e: number, workerId: number) {
        this.threadIndex = e;
        this.workerId = workerId;
    }

    getThreadIndex() {
        return this.threadIndex;
    }

    getWorkerId() {
        return this.workerId;
    }

    getJobType() {
        return this.jobType;
    }

    getAssetJobID() {
        return this.assetJobID;
    }

    getElapsedTime() {
        return Date.now() - this.startTime;
    }

    addResource(d: { destroy(): void }) {
        if (this.resources === undefined) {
            this.resources = new Array(1);
            this.resources[0] = d;
        } else {
            this.resources.push(d);
        }
    }

    destroyResources() {
        if (this.resources !== undefined) {
            for (let d = 0; d < this.resources.length; d++) {
                this.resources[d].destroy();
            }
            this.resources = undefined;
        }
    }

    tidyup() {
        setTimeout(this.timeout.bind(this), ASSET_JOB_TIMEOUT);
    }

    timeout() {
        this.status = AssetJobStatus.TIMEOUT$0;
        this.destroyResources();
    }

    cancel() {
        this.status = AssetJobStatus.CANCELLED;
    }
}
