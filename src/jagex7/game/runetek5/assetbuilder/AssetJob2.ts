import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 789 obf: bootstrap.bqs
export interface AssetJob2 {
    // 789 obf: bootstrap.bqs._dpt
    method_2670(): number;

    // 789 obf: bootstrap.bqs._dpv
    method_2671(): number;

    // 789 obf: bootstrap.bqs._dpx
    method_2213(): number;

    // 789 obf: bootstrap.bqs._dpz
    method_1223(): unknown;

    // 789 obf: bootstrap.bqs._dqa
    method_2672(): number | undefined;

    // 789 obf: bootstrap.bqs._dqc
    method_2673(): unknown;

    // 789 obf: bootstrap.bqs._dqd
    method_2674(): number | undefined;

    // 789 obf: bootstrap.bqs._dqf
    method_2675(): unknown;

    // 789 obf: bootstrap.bqs._ia
    method_1237(): boolean;

    // 789 obf: bootstrap.bqs._dqg
    method_2676(): boolean;

    // 789 obf: bootstrap.bqs.cancel
    cancel(): void;

    // 789 obf: bootstrap.bqs._dqi
    method_2677(): boolean;

    // 789 obf: bootstrap.bqs._dqk
    method_2678(arg0?: unknown): never;

    // 789 obf: bootstrap.bqs._dql
    method_2679(arg0?: unknown): never;

    // 789 obf: bootstrap.bqs._dqn
    method_2680(arg0?: unknown): never;

    // 789 obf: bootstrap.bqs._dqp
    method_1175(): void;

    // 789 obf: bootstrap.bqs._dqq
    method_2681(): void;

    // 789 obf: bootstrap.bqs._dqs
    method_2682(): void;

    // 789 obf: bootstrap.bqs._dqv
    method_2683(): void;

    // 789 obf: bootstrap.bqs._dqy
    method_2684(arg0: number, arg1: unknown): void;

    // 789 obf: bootstrap.bqs._dra
    method_2685(arg0: {
        // 789 obf: bootstrap._jc
        method_135: () => void;
    }): void;

    // 789 obf: bootstrap.bqs._drb
    method_2686(): void;

    // 789 obf: bootstrap.bqs.tidyup
    tidyup(): void;

    // 789 obf: bootstrap.bqs.timeout
    timeout(): void;
    // 789 obf: bootstrap.bqs.jobType
    jobType: number;
    // 789 obf: bootstrap.bqs._dpo
    field_3104: number;
    // 789 obf: bootstrap.bqs.priority
    priority: unknown;
    // 789 obf: bootstrap.bqs.status
    status: number;
    // 789 obf: bootstrap.bqs._dpp
    field_3105: number | undefined;
    // 789 obf: bootstrap.bqs.result
    result: number | undefined;
    // 789 obf: bootstrap.bqs._dpr
    field_3106: unknown;
    // 789 obf: bootstrap.bqs._dps
    field_3107: { method_135: () => void }[] | undefined;
}

// 789 obf: bootstrap.bqs

// 789 obf: bootstrap.bqs.a
const field_5816 = 2e3;
// 789 obf: bootstrap.bqs.d
let field_5817 = 0;
// 789 obf: bootstrap.bqs.c
const field_5818 = false;

// 789 obf: bootstrap.bqs.<init>
// 789 obf: bootstrap.bqs
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('524 ');
    }
    this.jobType = arg0;
    this.field_3104 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_3105 = undefined;
    this.result = undefined;
    this.field_3106 = undefined;
    this.field_3107 = undefined;
} as {
    // 789 obf: bootstrap.bqs.<init>
    new (arg0?: number, arg1?: number, arg2?: unknown): AssetJob2;

    // 789 obf: bootstrap.bqs.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 789 obf: bootstrap.bqs.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_2670'
        | 'method_2671'
        | 'method_2213'
        | 'method_1223'
        | 'method_2672'
        | 'method_2673'
        | 'method_2674'
        | 'method_2675'
        | 'method_1237'
        | 'method_2676'
        | 'cancel'
        | 'method_2677'
        | 'method_2678'
        | 'method_2679'
        | 'method_2680'
        | 'method_1175'
        | 'method_2681'
        | 'method_2682'
        | 'method_2683'
        | 'method_2684'
        | 'method_2685'
        | 'method_2686'
        | 'tidyup'
        | 'timeout'
    >;
};
// 789 obf: bootstrap.bqs
class AssetJob2Methods {
    // 789 obf: bootstrap.bqs._dpt
    method_2670(this: AssetJob2): number {
        return this.jobType;
    }

    // 789 obf: bootstrap.bqs._dpv
    method_2671(this: AssetJob2): number {
        return this.field_3104;
    }

    // 789 obf: bootstrap.bqs._dpx
    method_2213(this: AssetJob2): number {
        return this.status;
    }

    // 789 obf: bootstrap.bqs._dpz
    method_1223(this: AssetJob2): unknown {
        return this.priority;
    }

    // 789 obf: bootstrap.bqs._dqa
    method_2672(this: AssetJob2): number | undefined {
        return this.field_3105;
    }

    // 789 obf: bootstrap.bqs._dqc
    method_2673(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 789 obf: bootstrap.bqs._dqd
    method_2674(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 789 obf: bootstrap.bqs._dqf
    method_2675(this: AssetJob2): unknown {
        return this.field_3106;
    }

    // 789 obf: bootstrap.bqs._ia
    method_1237(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 789 obf: bootstrap.bqs._dqg
    method_2676(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_3098;
    }

    // 789 obf: bootstrap.bqs.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_2686();
    }

    // 789 obf: bootstrap.bqs._dqi
    method_2677(): boolean {
        throw new Error('525 ');
    }

    // 789 obf: bootstrap.bqs._dqk
    method_2678(arg0?: unknown): never {
        throw new Error('526 ');
    }

    // 789 obf: bootstrap.bqs._dql
    method_2679(arg0?: unknown): never {
        throw new Error('527 ');
    }

    // 789 obf: bootstrap.bqs._dqn
    method_2680(arg0?: unknown): never {
        throw new Error('528 ');
    }

    // 789 obf: bootstrap.bqs._dqp
    method_1175(this: AssetJob2): void {
        this.cancel();
    }

    // 789 obf: bootstrap.bqs._dqq
    method_2681(this: AssetJob2): void {
        this.field_3105 = field_5817++;
        if (field_5817 > 65535) {
            field_5817 = 0;
        }
        this.status = AssetJobStatus2.field_3101;
    }

    // 789 obf: bootstrap.bqs._dqs
    method_2682(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_3102;
    }

    // 789 obf: bootstrap.bqs._dqv
    method_2683(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_3103;
    }

    // 789 obf: bootstrap.bqs._dqy
    method_2684(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_3106 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 789 obf: bootstrap.bqs._dra
    method_2685(
        this: AssetJob2,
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

    // 789 obf: bootstrap.bqs._drb
    method_2686(this: AssetJob2): void {
        if (this.field_3107 !== undefined) {
            for (let var1 = 0; var1 < this.field_3107.length; var1++) {
                this.field_3107[var1].method_135();
            }
            this.field_3107 = undefined;
        }
    }

    // 789 obf: bootstrap.bqs.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5816);
    }

    // 789 obf: bootstrap.bqs.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_3100;
        this.method_2686();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
