import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 854 obf: bootstrap.bnp
export interface AssetJob2<TResult = unknown> {
    // 854 obf: bootstrap.bnp._dpi
    method_971(): number;

    // 854 obf: bootstrap.bnp._dpk
    method_1529(): number;

    // 854 obf: bootstrap.bnp._dpl
    method_974(): number;

    // 854 obf: bootstrap.bnp._dpn
    method_976(): unknown;

    // 854 obf: bootstrap.bnp._dpo
    method_1530(): number | undefined;

    // 854 obf: bootstrap.bnp._dpp
    method_1531(): unknown;

    // 854 obf: bootstrap.bnp._dpr
    method_988(): number | undefined;

    // 854 obf: bootstrap.bnp._dpt
    method_1532(): TResult | undefined;

    // 854 obf: bootstrap.bnp._ir
    method_789(): boolean;

    // 854 obf: bootstrap.bnp._dpv
    method_1533(): boolean;

    // 854 obf: bootstrap.bnp.cancel
    cancel(): void;

    // 854 obf: bootstrap.bnp._dpx
    method_985(): boolean;

    // 854 obf: bootstrap.bnp._dpz
    method_1534(arg0?: unknown): never;

    // 854 obf: bootstrap.bnp._dqb
    method_1535(arg0?: unknown): never;

    // 854 obf: bootstrap.bnp._dqc
    method_1536(arg0?: unknown): never;

    // 854 obf: bootstrap.bnp._dqe
    method_1125(): void;

    // 854 obf: bootstrap.bnp._dqf
    method_1537(): void;

    // 854 obf: bootstrap.bnp._dqh
    method_1538(): void;

    // 854 obf: bootstrap.bnp._dqk
    method_1539(): void;

    // 854 obf: bootstrap.bnp._dqm
    method_1540(arg0: number, arg1: unknown): void;

    // 854 obf: bootstrap.bnp._dqn
    method_983(arg0: {
        // 854 obf: bootstrap._jl
        method_302: () => void;
    }): void;

    // 854 obf: bootstrap.bnp._dqo
    method_984(): void;

    // 854 obf: bootstrap.bnp.tidyup
    tidyup(): void;

    // 854 obf: bootstrap.bnp.timeout
    timeout(): void;
    // 854 obf: bootstrap.bnp.jobType
    jobType: number;
    // 854 obf: bootstrap.bnp._dpb
    field_1574: number;
    // 854 obf: bootstrap.bnp.priority
    priority: unknown;
    // 854 obf: bootstrap.bnp.status
    status: number;
    // 854 obf: bootstrap.bnp._dpd
    field_1575: number | undefined;
    // 854 obf: bootstrap.bnp.result
    result: number | undefined;
    // 854 obf: bootstrap.bnp._dpf
    field_1576: TResult | undefined;
    // 854 obf: bootstrap.bnp._dpg
    field_1007: { method_302: () => void }[] | undefined;
}

// 854 obf: bootstrap.bnp

// 854 obf: bootstrap.bnp.a
const field_5342 = 2e3;
// 854 obf: bootstrap.bnp.d
let field_5343 = 0;
// 854 obf: bootstrap.bnp.c
const field_5344 = false;

// 854 obf: bootstrap.bnp.<init>
// 854 obf: bootstrap.bnp
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('1084 ');
    }
    this.jobType = arg0;
    this.field_1574 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_1575 = undefined;
    this.result = undefined;
    this.field_1576 = undefined;
    this.field_1007 = undefined;
} as {
    // 854 obf: bootstrap.bnp.<init>
    new <TResult = unknown>(arg0?: number, arg1?: number, arg2?: unknown): AssetJob2<TResult>;

    // 854 obf: bootstrap.bnp.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 854 obf: bootstrap.bnp.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_971'
        | 'method_1529'
        | 'method_974'
        | 'method_976'
        | 'method_1530'
        | 'method_1531'
        | 'method_988'
        | 'method_1532'
        | 'method_789'
        | 'method_1533'
        | 'cancel'
        | 'method_985'
        | 'method_1534'
        | 'method_1535'
        | 'method_1536'
        | 'method_1125'
        | 'method_1537'
        | 'method_1538'
        | 'method_1539'
        | 'method_1540'
        | 'method_983'
        | 'method_984'
        | 'tidyup'
        | 'timeout'
    >;
};
// 854 obf: bootstrap.bnp
class AssetJob2Methods {
    // 854 obf: bootstrap.bnp._dpi
    method_971(this: AssetJob2): number {
        return this.jobType;
    }

    // 854 obf: bootstrap.bnp._dpk
    method_1529(this: AssetJob2): number {
        return this.field_1574;
    }

    // 854 obf: bootstrap.bnp._dpl
    method_974(this: AssetJob2): number {
        return this.status;
    }

    // 854 obf: bootstrap.bnp._dpn
    method_976(this: AssetJob2): unknown {
        return this.priority;
    }

    // 854 obf: bootstrap.bnp._dpo
    method_1530(this: AssetJob2): number | undefined {
        return this.field_1575;
    }

    // 854 obf: bootstrap.bnp._dpp
    method_1531(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 854 obf: bootstrap.bnp._dpr
    method_988(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 854 obf: bootstrap.bnp._dpt
    method_1532(this: AssetJob2): unknown {
        return this.field_1576;
    }

    // 854 obf: bootstrap.bnp._ir
    method_789(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 854 obf: bootstrap.bnp._dpv
    method_1533(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_1570;
    }

    // 854 obf: bootstrap.bnp.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_984();
    }

    // 854 obf: bootstrap.bnp._dpx
    method_985(): boolean {
        throw new Error('1085 ');
    }

    // 854 obf: bootstrap.bnp._dpz
    method_1534(arg0?: unknown): never {
        throw new Error('1086 ');
    }

    // 854 obf: bootstrap.bnp._dqb
    method_1535(arg0?: unknown): never {
        throw new Error('1087 ');
    }

    // 854 obf: bootstrap.bnp._dqc
    method_1536(arg0?: unknown): never {
        throw new Error('1088 ');
    }

    // 854 obf: bootstrap.bnp._dqe
    method_1125(this: AssetJob2): void {
        this.cancel();
    }

    // 854 obf: bootstrap.bnp._dqf
    method_1537(this: AssetJob2): void {
        this.field_1575 = field_5343++;
        if (field_5343 > 65535) {
            field_5343 = 0;
        }
        this.status = AssetJobStatus2.field_999;
    }

    // 854 obf: bootstrap.bnp._dqh
    method_1538(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1573;
    }

    // 854 obf: bootstrap.bnp._dqk
    method_1539(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1000;
    }

    // 854 obf: bootstrap.bnp._dqm
    method_1540(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_1576 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 854 obf: bootstrap.bnp._dqn
    method_983(
        this: AssetJob2,
        arg0: {
            // 854 obf: bootstrap._jl
            method_302: () => void;
        }
    ): void {
        if (this.field_1007 === undefined) {
            this.field_1007 = new Array<{ method_302: () => void }>(1);
            this.field_1007[0] = arg0;
        } else {
            this.field_1007.push(arg0);
        }
    }

    // 854 obf: bootstrap.bnp._dqo
    method_984(this: AssetJob2): void {
        if (this.field_1007 !== undefined) {
            for (let var1 = 0; var1 < this.field_1007.length; var1++) {
                this.field_1007[var1].method_302();
            }
            this.field_1007 = undefined;
        }
    }

    // 854 obf: bootstrap.bnp.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5342);
    }

    // 854 obf: bootstrap.bnp.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_1572;
        this.method_984();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
