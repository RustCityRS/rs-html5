import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 789 obf: bootstrap.bv
export interface class_100 {
    // 789 obf: bootstrap.bv._dpt
    method_2670(): number;

    // 789 obf: bootstrap.bv._wol
    method_2888(): number;

    // 789 obf: bootstrap.bv._wom
    method_2889(arg0: unknown): void;

    // 789 obf: bootstrap.bv._dpx
    method_2213(): unknown;

    // 789 obf: bootstrap.bv._won
    method_2890(arg0: unknown): void;

    // 789 obf: bootstrap.bv._dpz
    method_1223(): unknown;

    // 789 obf: bootstrap.bv._woo
    method_2891(arg0: number, arg1: number): void;

    // 789 obf: bootstrap.bv._ent
    method_2892(): number;

    // 789 obf: bootstrap.bv._woq
    method_2893(): number;

    // 789 obf: bootstrap.bv._wor
    method_2894(): number;

    // 789 obf: bootstrap.bv._wos
    method_2895(): number;

    // 789 obf: bootstrap.bv._wou
    method_2896(): number;

    // 789 obf: bootstrap.bv._dra
    method_2685(arg0: {
        // 789 obf: bootstrap._jc
        method_135: () => void;
    }): void;

    // 789 obf: bootstrap.bv._drb
    method_2686(): void;

    // 789 obf: bootstrap.bv.tidyup
    tidyup(): void;

    // 789 obf: bootstrap.bv.timeout
    timeout(): void;

    // 789 obf: bootstrap.bv.cancel
    cancel(): void;
    // 789 obf: bootstrap.bv.jobType
    jobType: number;
    // 789 obf: bootstrap.bv._dyn
    messageType: number;
    // 789 obf: bootstrap.bv.priority
    priority: unknown;
    // 789 obf: bootstrap.bv._woj
    field_3285: number;
    // 789 obf: bootstrap.bv.status
    status: unknown;
    // 789 obf: bootstrap.bv._eir
    threadIndex: number;
    // 789 obf: bootstrap.bv._ene
    workerId: number;
    // 789 obf: bootstrap.bv._gwz
    field_3286: number;
    // 789 obf: bootstrap.bv._dps
    field_3107: { method_135: () => void }[] | undefined;
}

// 789 obf: bootstrap.bv

// 789 obf: bootstrap.bv.a
const field_5888 = 2e3;
// 789 obf: bootstrap.bv.c
let field_5889 = 0;

// 789 obf: bootstrap.bv.<init>
// 789 obf: bootstrap.bv
export const class_100 = function class_100Initializer(this: class_100, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1356 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_3285 = field_5889++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_3286 = -1;
    this.field_3107 = undefined;
} as {
    // 789 obf: bootstrap.bv.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_100;

    // 789 obf: bootstrap.bv.<init>
    (this: class_100, arg0: number, arg1: number, arg2?: unknown): void;
    // 789 obf: bootstrap.bv.prototype
    prototype: Pick<
        class_100,
        | 'method_2670'
        | 'method_2888'
        | 'method_2889'
        | 'method_2213'
        | 'method_2890'
        | 'method_1223'
        | 'method_2891'
        | 'method_2892'
        | 'method_2893'
        | 'method_2894'
        | 'method_2895'
        | 'method_2896'
        | 'method_2685'
        | 'method_2686'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 789 obf: bootstrap.bv
class class_100Methods {
    // 789 obf: bootstrap.bv._dpt
    method_2670(this: class_100): number {
        return this.jobType;
    }

    // 789 obf: bootstrap.bv._wol
    method_2888(this: class_100): number {
        return this.messageType;
    }

    // 789 obf: bootstrap.bv._wom
    method_2889(this: class_100, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_3103) {
            this.field_3286 = Date.now();
        }
    }

    // 789 obf: bootstrap.bv._dpx
    method_2213(this: class_100): unknown {
        return this.status;
    }

    // 789 obf: bootstrap.bv._won
    method_2890(this: class_100, arg0: unknown): void {
        this.priority = arg0;
    }

    // 789 obf: bootstrap.bv._dpz
    method_1223(this: class_100): unknown {
        return this.priority;
    }

    // 789 obf: bootstrap.bv._woo
    method_2891(this: class_100, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 789 obf: bootstrap.bv._ent
    method_2892(this: class_100): number {
        return this.threadIndex;
    }

    // 789 obf: bootstrap.bv._woq
    method_2893(this: class_100): number {
        return this.workerId;
    }

    // 789 obf: bootstrap.bv._wor
    method_2894(this: class_100): number {
        return this.jobType;
    }

    // 789 obf: bootstrap.bv._wos
    method_2895(this: class_100): number {
        return this.field_3285;
    }

    // 789 obf: bootstrap.bv._wou
    method_2896(this: class_100): number {
        return Date.now() - this.field_3286;
    }

    // 789 obf: bootstrap.bv._dra
    method_2685(
        this: class_100,
        arg0: {
            // 789 obf: bootstrap._jc
            method_135: () => void;
        }
    ): void {
        if (this.field_3107 === undefined) {
            this.field_3107 = new Array<{ method_135: () => void }>(1);
            this.field_3107[0] = arg0;
        } else {
            this.field_3107.push(arg0);
        }
    }

    // 789 obf: bootstrap.bv._drb
    method_2686(this: class_100): void {
        if (this.field_3107 !== undefined) {
            for (let var1 = 0; var1 < this.field_3107.length; var1++) {
                this.field_3107[var1].method_135();
            }
            this.field_3107 = undefined;
        }
    }

    // 789 obf: bootstrap.bv.tidyup
    tidyup(this: class_100): void {
        setTimeout(this.timeout.bind(this), field_5888);
    }

    // 789 obf: bootstrap.bv.timeout
    timeout(this: class_100): void {
        this.status = AssetJobStatus.field_3283;
        this.method_2686();
    }

    // 789 obf: bootstrap.bv.cancel
    cancel(this: class_100): void {
        this.status = AssetJobStatus.field_3284;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_100.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
