import { AssetJobStatus } from './AssetJobStatus';

// 858 obf: bootstrap.bln
export interface AssetJob {
    // 858 obf: bootstrap.bln._dpk
    getAssetJobType(): number;

    // 858 obf: bootstrap.bln._xuq
    method_594(): number;

    // 858 obf: bootstrap.bln._qkd
    method_595(arg0: unknown): void;

    // 858 obf: bootstrap.bln._dpm
    getStatus(): unknown;

    // 858 obf: bootstrap.bln._xur
    setPriority(arg0: unknown): void;

    // 858 obf: bootstrap.bln._dpn
    getPriority(): unknown;

    // 858 obf: bootstrap.bln._xut
    method_596(arg0: number, arg1: number): void;

    // 858 obf: bootstrap.bln._enq
    method_597(): number;

    // 858 obf: bootstrap.bln._xuv
    method_598(): number;

    // 858 obf: bootstrap.bln._xux
    method_599(): number;

    // 858 obf: bootstrap.bln._xuy
    method_600(): number;

    // 858 obf: bootstrap.bln._xva
    method_601(): number;

    // 858 obf: bootstrap.bln._dqo
    method_602(arg0: {
        // 858 obf: bootstrap._iv
        destroy: () => void;
    }): void;

    // 858 obf: bootstrap.bln._dqq
    method_603(): void;

    // 858 obf: bootstrap.bln.tidyup
    tidyup(): void;

    // 858 obf: bootstrap.bln.timeout
    timeout(): void;

    // 858 obf: bootstrap.bln.cancel
    cancel(): void;
    // 858 obf: bootstrap.bln.jobType
    jobType: number;
    // 858 obf: bootstrap.bln._dyc
    messageType: number;
    // 858 obf: bootstrap.bln.priority
    priority: unknown;
    // 858 obf: bootstrap.bln._xuo
    assetJobID: number;
    // 858 obf: bootstrap.bln.status
    status: unknown;
    // 858 obf: bootstrap.bln._eis
    threadIndex: number;
    // 858 obf: bootstrap.bln._eng
    workerId: number;
    // 858 obf: bootstrap.bln._ham
    field_599: number;
    // 858 obf: bootstrap.bln._dpi
    field_600: { destroy: () => void }[] | undefined;
}

// 858 obf: bootstrap.bln

// 858 obf: bootstrap.bln.a
const field_3022 = 2e3;
// 858 obf: bootstrap.bln.c
let field_3023 = 0;

// 858 obf: bootstrap.bln.<init>
// 858 obf: bootstrap.bln
export const AssetJob = function AssetJobInitializer(this: AssetJob, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1819 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.assetJobID = field_3023++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_599 = -1;
    this.field_600 = undefined;
} as {
    // 858 obf: bootstrap.bln.<init>
    new (arg0: number, arg1: number, arg2?: unknown): AssetJob;

    // 858 obf: bootstrap.bln.<init>
    (this: AssetJob, arg0: number, arg1: number, arg2?: unknown): void;
    // 858 obf: bootstrap.bln.prototype
    prototype: Pick<
        AssetJob,
        | 'getAssetJobType'
        | 'method_594'
        | 'method_595'
        | 'getStatus'
        | 'setPriority'
        | 'getPriority'
        | 'method_596'
        | 'method_597'
        | 'method_598'
        | 'method_599'
        | 'method_600'
        | 'method_601'
        | 'method_602'
        | 'method_603'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 858 obf: bootstrap.bln
class AssetJobMethods {
    // 858 obf: bootstrap.bln._dpk
    getAssetJobType(this: AssetJob): number {
        return this.jobType;
    }

    // 858 obf: bootstrap.bln._xuq
    method_594(this: AssetJob): number {
        return this.messageType;
    }

    // 858 obf: bootstrap.bln._qkd
    method_595(this: AssetJob, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.RUNNING) {
            this.field_599 = Date.now();
        }
    }

    // 858 obf: bootstrap.bln._dpm
    getStatus(this: AssetJob): unknown {
        return this.status;
    }

    // 858 obf: bootstrap.bln._xur
    setPriority(this: AssetJob, arg0: unknown): void {
        this.priority = arg0;
    }

    // 858 obf: bootstrap.bln._dpn
    getPriority(this: AssetJob): unknown {
        return this.priority;
    }

    // 858 obf: bootstrap.bln._xut
    method_596(this: AssetJob, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 858 obf: bootstrap.bln._enq
    method_597(this: AssetJob): number {
        return this.threadIndex;
    }

    // 858 obf: bootstrap.bln._xuv
    method_598(this: AssetJob): number {
        return this.workerId;
    }

    // 858 obf: bootstrap.bln._xux
    method_599(this: AssetJob): number {
        return this.jobType;
    }

    // 858 obf: bootstrap.bln._xuy
    method_600(this: AssetJob): number {
        return this.assetJobID;
    }

    // 858 obf: bootstrap.bln._xva
    method_601(this: AssetJob): number {
        return Date.now() - this.field_599;
    }

    // 858 obf: bootstrap.bln._dqo
    method_602(
        this: AssetJob,
        arg0: {
            // 858 obf: bootstrap._iv
            destroy: () => void;
        }
    ): void {
        if (this.field_600 === undefined) {
            this.field_600 = new Array<{ destroy: () => void }>(1);
            this.field_600[0] = arg0;
        } else {
            this.field_600.push(arg0);
        }
    }

    // 858 obf: bootstrap.bln._dqq
    method_603(this: AssetJob): void {
        if (this.field_600 !== undefined) {
            for (let var1 = 0; var1 < this.field_600.length; var1++) {
                this.field_600[var1].destroy();
            }
            this.field_600 = undefined;
        }
    }

    // 858 obf: bootstrap.bln.tidyup
    tidyup(this: AssetJob): void {
        setTimeout(this.timeout.bind(this), field_3022);
    }

    // 858 obf: bootstrap.bln.timeout
    timeout(this: AssetJob): void {
        this.status = AssetJobStatus.TIMEOUT$0;
        this.method_603();
    }

    // 858 obf: bootstrap.bln.cancel
    cancel(this: AssetJob): void {
        this.status = AssetJobStatus.field_466;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
