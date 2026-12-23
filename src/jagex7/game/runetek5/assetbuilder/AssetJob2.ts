// 858 bootstrap.bcs (module 366)
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { AssetTransferBuffer } from './AssetTransferBuffer';
import type { BuildModelWorker } from './jobs/buildmodel/BuildModelWorker';
import type { BuildCombinedLocationWorker } from './jobs/buildcombinedlocation/BuildCombinedLocationWorker';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetJobResult } from './AssetJobResult';

const a = 2000;
let nextAssetJobID = 0;

export type AssetTask = BuildModelWorker | BuildCombinedLocationWorker;

export class AssetJob2<Result extends object = object> {
    readonly jobType: number;
    readonly messageType: number;
    readonly priority: number;

    status: number;
    assetJobID: number | undefined;
    result: number | undefined;
    firstResult: boolean | null | undefined;
    member4208?: Result;
    member2848: Array<{ destroy(): void }> | undefined;

    constructor(jobType: number, messageType: number, priority: number) {
        this.jobType = jobType;
        this.messageType = messageType;
        this.priority = priority;
        this.status = AssetJobStatus2.CREATED;
    }

    getAssetJobType() {
        return this.jobType;
    }

    getMessageType() {
        return this.messageType;
    }

    getStatus() {
        return this.status;
    }

    getPriority() {
        return this.priority;
    }

    getAssetJobID() {
        return this.assetJobID;
    }

    member4211() {
        return this.firstResult;
    }

    member2868() {
        return this.result;
    }

    member4212() {
        return this.member4208;
    }

    member1999() {
        return this.status === AssetJobStatus2.FINISHED;
    }

    member4213() {
        return this.result === AssetJobResult.member4202;
    }

    cancel() {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.member2860();
    }

    runFirst(resourceProvider: typeof Js5ResourceProvider, configProvider: typeof ConfigProvider): boolean | null | undefined {
        throw new Error('949 ');
    }

    serializeForTransfer(e: Packet | AssetTransferBuffer): void {
        throw new Error('950 ');
    }

    member4214(e: Packet): AssetTask {
        throw new Error('951 ');
    }

    member4215(e: Packet | AssetTransferBuffer, context?: number): Result {
        throw new Error('952 ');
    }

    onPriorityEvicted() {
        this.cancel();
    }

    member4216() {
        this.assetJobID = nextAssetJobID++;
        if (nextAssetJobID > 65535) {
            nextAssetJobID = 0;
        }
        this.status = AssetJobStatus2.member2835;
    }

    member4217() {
        this.status = AssetJobStatus2.member4205;
    }

    member4218() {
        this.status = AssetJobStatus2.member2836;
    }

    member4219(g: number, e?: Result) {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = g;
            this.member4208 = e;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    member2859(e: { destroy(): void }) {
        if (this.member2848 === undefined) {
            this.member2848 = new Array(1);
            this.member2848[0] = e;
        } else {
            this.member2848.push(e);
        }
    }

    member2860() {
        if (this.member2848 !== undefined) {
            for (let e = 0; e < this.member2848.length; e++) {
                this.member2848[e].destroy();
            }
            this.member2848 = undefined;
        }
    }

    tidyup() {
        setTimeout(this.timeout.bind(this), a);
    }

    timeout() {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.member4204;
        this.member2860();
    }
}
