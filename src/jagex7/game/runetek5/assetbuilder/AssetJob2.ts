import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 831 obf: bootstrap.jz
export interface AssetJob2 {
    // 831 obf: bootstrap.jz._drl
    method_1967(): number;

    // 831 obf: bootstrap.jz._drn
    method_2696(): number;

    // 831 obf: bootstrap.jz._drp
    method_1202(): number;

    // 831 obf: bootstrap.jz._drr
    method_1227(): unknown;

    // 831 obf: bootstrap.jz._drs
    method_2697(): number | undefined;

    // 831 obf: bootstrap.jz._dru
    method_3388(): unknown;

    // 831 obf: bootstrap.jz._drv
    method_1995(): number | undefined;

    // 831 obf: bootstrap.jz._drx
    method_3389(): unknown;

    // 831 obf: bootstrap.jz._ie
    method_1083(): boolean;

    // 831 obf: bootstrap.jz._dry
    method_3390(): boolean;

    // 831 obf: bootstrap.jz.cancel
    cancel(): void;

    // 831 obf: bootstrap.jz._drz
    method_1963(): boolean;

    // 831 obf: bootstrap.jz._dsb
    method_2698(arg0?: unknown): never;

    // 831 obf: bootstrap.jz._dsc
    method_2781(arg0?: unknown): never;

    // 831 obf: bootstrap.jz._dse
    method_2699(arg0?: unknown): never;

    // 831 obf: bootstrap.jz._dsf
    method_1268(): void;

    // 831 obf: bootstrap.jz._dsg
    method_2782(): void;

    // 831 obf: bootstrap.jz._dsi
    method_2784(): void;

    // 831 obf: bootstrap.jz._dsl
    method_2677(): void;

    // 831 obf: bootstrap.jz._dso
    method_2678(arg0: number, arg1: unknown): void;

    // 831 obf: bootstrap.jz._dsq
    method_1971(arg0: {
        // 831 obf: bootstrap._je
        method_420: () => void;
    }): void;

    // 831 obf: bootstrap.jz._dss
    method_1994(): void;

    // 831 obf: bootstrap.jz.tidyup
    tidyup(): void;

    // 831 obf: bootstrap.jz.timeout
    timeout(): void;
    // 831 obf: bootstrap.jz.jobType
    jobType: number;
    // 831 obf: bootstrap.jz._dre
    field_3790: number;
    // 831 obf: bootstrap.jz.priority
    priority: unknown;
    // 831 obf: bootstrap.jz.status
    status: number;
    // 831 obf: bootstrap.jz._drg
    field_3791: number | undefined;
    // 831 obf: bootstrap.jz.result
    result: number | undefined;
    // 831 obf: bootstrap.jz._dri
    field_3792: unknown;
    // 831 obf: bootstrap.jz._drk
    field_2468: { method_420: () => void }[] | undefined;
}

// 831 obf: bootstrap.jz

// 831 obf: bootstrap.jz.a
const field_6307 = 2e3;
// 831 obf: bootstrap.jz.d
let field_6308 = 0;
// 831 obf: bootstrap.jz.c
const field_6309 = false;

// 831 obf: bootstrap.jz.<init>
// 831 obf: bootstrap.jz
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('84 ');
    }
    this.jobType = arg0;
    this.field_3790 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_3791 = undefined;
    this.result = undefined;
    this.field_3792 = undefined;
    this.field_2468 = undefined;
} as {
    // 831 obf: bootstrap.jz.<init>
    new (arg0?: number, arg1?: number, arg2?: unknown): AssetJob2;

    // 831 obf: bootstrap.jz.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 831 obf: bootstrap.jz.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_1967'
        | 'method_2696'
        | 'method_1202'
        | 'method_1227'
        | 'method_2697'
        | 'method_3388'
        | 'method_1995'
        | 'method_3389'
        | 'method_1083'
        | 'method_3390'
        | 'cancel'
        | 'method_1963'
        | 'method_2698'
        | 'method_2781'
        | 'method_2699'
        | 'method_1268'
        | 'method_2782'
        | 'method_2784'
        | 'method_2677'
        | 'method_2678'
        | 'method_1971'
        | 'method_1994'
        | 'tidyup'
        | 'timeout'
    >;
};
// 831 obf: bootstrap.jz
class AssetJob2Methods {
    // 831 obf: bootstrap.jz._drl
    method_1967(this: AssetJob2): number {
        return this.jobType;
    }

    // 831 obf: bootstrap.jz._drn
    method_2696(this: AssetJob2): number {
        return this.field_3790;
    }

    // 831 obf: bootstrap.jz._drp
    method_1202(this: AssetJob2): number {
        return this.status;
    }

    // 831 obf: bootstrap.jz._drr
    method_1227(this: AssetJob2): unknown {
        return this.priority;
    }

    // 831 obf: bootstrap.jz._drs
    method_2697(this: AssetJob2): number | undefined {
        return this.field_3791;
    }

    // 831 obf: bootstrap.jz._dru
    method_3388(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 831 obf: bootstrap.jz._drv
    method_1995(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 831 obf: bootstrap.jz._drx
    method_3389(this: AssetJob2): unknown {
        return this.field_3792;
    }

    // 831 obf: bootstrap.jz._ie
    method_1083(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 831 obf: bootstrap.jz._dry
    method_3390(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_3150;
    }

    // 831 obf: bootstrap.jz.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_1994();
    }

    // 831 obf: bootstrap.jz._drz
    method_1963(): boolean {
        throw new Error('85 ');
    }

    // 831 obf: bootstrap.jz._dsb
    method_2698(arg0?: unknown): never {
        throw new Error('86 ');
    }

    // 831 obf: bootstrap.jz._dsc
    method_2781(arg0?: unknown): never {
        throw new Error('87 ');
    }

    // 831 obf: bootstrap.jz._dse
    method_2699(arg0?: unknown): never {
        throw new Error('88 ');
    }

    // 831 obf: bootstrap.jz._dsf
    method_1268(this: AssetJob2): void {
        this.cancel();
    }

    // 831 obf: bootstrap.jz._dsg
    method_2782(this: AssetJob2): void {
        this.field_3791 = field_6308++;
        if (field_6308 > 65535) {
            field_6308 = 0;
        }
        this.status = AssetJobStatus2.field_2442;
    }

    // 831 obf: bootstrap.jz._dsi
    method_2784(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_3149;
    }

    // 831 obf: bootstrap.jz._dsl
    method_2677(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2443;
    }

    // 831 obf: bootstrap.jz._dso
    method_2678(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_3792 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 831 obf: bootstrap.jz._dsq
    method_1971(
        this: AssetJob2,
        arg0: {
            // 831 obf: bootstrap._je
            method_420: () => void;
        }
    ): void {
        if (this.field_2468 === undefined) {
            this.field_2468 = new Array<{ method_420: () => void }>(1);
            this.field_2468[0] = arg0;
        } else {
            this.field_2468.push(arg0);
        }
    }

    // 831 obf: bootstrap.jz._dss
    method_1994(this: AssetJob2): void {
        if (this.field_2468 !== undefined) {
            for (let var1 = 0; var1 < this.field_2468.length; var1++) {
                this.field_2468[var1].method_420();
            }
            this.field_2468 = undefined;
        }
    }

    // 831 obf: bootstrap.jz.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_6307);
    }

    // 831 obf: bootstrap.jz.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_3152;
        this.method_1994();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
