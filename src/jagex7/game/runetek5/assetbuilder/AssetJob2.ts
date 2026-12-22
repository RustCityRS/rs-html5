// 858 bootstrap.bcs (module 366)
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetJobResult } from './AssetJobResult';
const a = 2000;
let d = 0;
const c = false;
export class AssetJob2 {
    declare jobType: any;
    declare member4206: any;
    declare priority: any;
    declare status: any;
    declare member4207: any;
    declare result: any;
    declare firstResult: unknown;
    declare member4208: any;
    declare member2848: any[];
    constructor(jobType, g, priority) {
        if (jobType === undefined || g === undefined || priority === undefined) {
            throw new Error('948 ');
        }
        this.jobType = jobType;
        this.member4206 = g;
        this.priority = priority;
        this.status = AssetJobStatus2.CREATED;
        this.member4207 = undefined;
        this.result = undefined;
        this.member4208 = undefined;
        this.member2848 = undefined;
    }
    getAssetJobType() {
        return this.jobType;
    }
    member4209() {
        return this.member4206;
    }
    getStatus() {
        return this.status;
    }
    getPriority() {
        return this.priority;
    }
    member4210() {
        return this.member4207;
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
    runFirst(resourceProvider: unknown, configProvider: unknown, options?: unknown) {
        throw new Error('949 ');
    }
    serializeForTransfer(e) {
        throw new Error('950 ');
    }
    member4214(e) {
        throw new Error('951 ');
    }
    member4215(e, context?: unknown) {
        throw new Error('952 ');
    }
    member2735() {
        this.cancel();
    }
    member4216() {
        this.member4207 = d++;
        if (d > 65535) {
            d = 0;
        }
        this.status = AssetJobStatus2.member2835;
    }
    member4217() {
        this.status = AssetJobStatus2.member4205;
    }
    member4218() {
        this.status = AssetJobStatus2.member2836;
    }
    member4219(g, e) {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = g;
            this.member4208 = e;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }
    member2859(e) {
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
