import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 780 obf: bootstrap.bng
export interface AssetJob2 {
    // 780 obf: bootstrap.bng._dpn
    method_1777(): number;

    // 780 obf: bootstrap.bng._dpo
    method_1861(): number;

    // 780 obf: bootstrap.bng._dpp
    method_1771(): number;

    // 780 obf: bootstrap.bng._dpr
    method_1142(): unknown;

    // 780 obf: bootstrap.bng._dps
    method_1862(): number | undefined;

    // 780 obf: bootstrap.bng._dpt
    method_1863(): unknown;

    // 780 obf: bootstrap.bng._dpu
    method_1792(): number | undefined;

    // 780 obf: bootstrap.bng._dpv
    method_1864(): unknown;

    // 780 obf: bootstrap.bng._hu
    method_1139(): boolean;

    // 780 obf: bootstrap.bng._dpx
    method_1865(): boolean;

    // 780 obf: bootstrap.bng.cancel
    cancel(): void;

    // 780 obf: bootstrap.bng._dpz
    method_1773(): boolean;

    // 780 obf: bootstrap.bng._dqb
    method_1866(arg0?: unknown): never;

    // 780 obf: bootstrap.bng._dqd
    method_1867(arg0?: unknown): never;

    // 780 obf: bootstrap.bng._dqf
    method_1868(arg0?: unknown): never;

    // 780 obf: bootstrap.bng._dqh
    method_519(): void;

    // 780 obf: bootstrap.bng._dqj
    method_1869(): void;

    // 780 obf: bootstrap.bng._dqm
    method_1870(): void;

    // 780 obf: bootstrap.bng._dqo
    method_1871(): void;

    // 780 obf: bootstrap.bng._dqq
    method_1872(arg0: number, arg1: unknown): void;

    // 780 obf: bootstrap.bng._dqr
    method_1781(arg0: {
        // 780 obf: bootstrap._iq
        method_607: () => void;
    }): void;

    // 780 obf: bootstrap.bng._dqt
    method_1788(): void;

    // 780 obf: bootstrap.bng.tidyup
    tidyup(): void;

    // 780 obf: bootstrap.bng.timeout
    timeout(): void;
    // 780 obf: bootstrap.bng.jobType
    jobType: number;
    // 780 obf: bootstrap.bng._dph
    field_2534: number;
    // 780 obf: bootstrap.bng.priority
    priority: unknown;
    // 780 obf: bootstrap.bng.status
    status: number;
    // 780 obf: bootstrap.bng._dpi
    field_2535: number | undefined;
    // 780 obf: bootstrap.bng.result
    result: number | undefined;
    // 780 obf: bootstrap.bng._dpj
    field_2536: unknown;
    // 780 obf: bootstrap.bng._dpl
    field_2278: { method_607: () => void }[] | undefined;
}

// 780 obf: bootstrap.bng

// 780 obf: bootstrap.bng.a
const field_5343 = 2e3;
// 780 obf: bootstrap.bng.d
let field_5344 = 0;
// 780 obf: bootstrap.bng.c
const field_5345 = false;

// 780 obf: bootstrap.bng.<init>
// 780 obf: bootstrap.bng
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('710 ');
    }
    this.jobType = arg0;
    this.field_2534 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_2535 = undefined;
    this.result = undefined;
    this.field_2536 = undefined;
    this.field_2278 = undefined;
} as {
    // 780 obf: bootstrap.bng.<init>
    new (arg0?: number, arg1?: number, arg2?: unknown): AssetJob2;

    // 780 obf: bootstrap.bng.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 780 obf: bootstrap.bng.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_1777'
        | 'method_1861'
        | 'method_1771'
        | 'method_1142'
        | 'method_1862'
        | 'method_1863'
        | 'method_1792'
        | 'method_1864'
        | 'method_1139'
        | 'method_1865'
        | 'cancel'
        | 'method_1773'
        | 'method_1866'
        | 'method_1867'
        | 'method_1868'
        | 'method_519'
        | 'method_1869'
        | 'method_1870'
        | 'method_1871'
        | 'method_1872'
        | 'method_1781'
        | 'method_1788'
        | 'tidyup'
        | 'timeout'
    >;
};
// 780 obf: bootstrap.bng
class AssetJob2Methods {
    // 780 obf: bootstrap.bng._dpn
    method_1777(this: AssetJob2): number {
        return this.jobType;
    }

    // 780 obf: bootstrap.bng._dpo
    method_1861(this: AssetJob2): number {
        return this.field_2534;
    }

    // 780 obf: bootstrap.bng._dpp
    method_1771(this: AssetJob2): number {
        return this.status;
    }

    // 780 obf: bootstrap.bng._dpr
    method_1142(this: AssetJob2): unknown {
        return this.priority;
    }

    // 780 obf: bootstrap.bng._dps
    method_1862(this: AssetJob2): number | undefined {
        return this.field_2535;
    }

    // 780 obf: bootstrap.bng._dpt
    method_1863(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 780 obf: bootstrap.bng._dpu
    method_1792(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 780 obf: bootstrap.bng._dpv
    method_1864(this: AssetJob2): unknown {
        return this.field_2536;
    }

    // 780 obf: bootstrap.bng._hu
    method_1139(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 780 obf: bootstrap.bng._dpx
    method_1865(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_2530;
    }

    // 780 obf: bootstrap.bng.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_1788();
    }

    // 780 obf: bootstrap.bng._dpz
    method_1773(): boolean {
        throw new Error('711 ');
    }

    // 780 obf: bootstrap.bng._dqb
    method_1866(arg0?: unknown): never {
        throw new Error('712 ');
    }

    // 780 obf: bootstrap.bng._dqd
    method_1867(arg0?: unknown): never {
        throw new Error('713 ');
    }

    // 780 obf: bootstrap.bng._dqf
    method_1868(arg0?: unknown): never {
        throw new Error('714 ');
    }

    // 780 obf: bootstrap.bng._dqh
    method_519(this: AssetJob2): void {
        this.cancel();
    }

    // 780 obf: bootstrap.bng._dqj
    method_1869(this: AssetJob2): void {
        this.field_2535 = field_5344++;
        if (field_5344 > 65535) {
            field_5344 = 0;
        }
        this.status = AssetJobStatus2.field_2182;
    }

    // 780 obf: bootstrap.bng._dqm
    method_1870(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2533;
    }

    // 780 obf: bootstrap.bng._dqo
    method_1871(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2183;
    }

    // 780 obf: bootstrap.bng._dqq
    method_1872(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_2536 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 780 obf: bootstrap.bng._dqr
    method_1781(
        this: AssetJob2,
        arg0: {
            // 780 obf: bootstrap._iq
            method_607: () => void;
        }
    ): void {
        if (this.field_2278 === undefined) {
            this.field_2278 = new Array<{ method_607: () => void }>(1);
            this.field_2278[0] = arg0;
        } else {
            this.field_2278.push(arg0);
        }
    }

    // 780 obf: bootstrap.bng._dqt
    method_1788(this: AssetJob2): void {
        if (this.field_2278 !== undefined) {
            for (let var1 = 0; var1 < this.field_2278.length; var1++) {
                this.field_2278[var1].method_607();
            }
            this.field_2278 = undefined;
        }
    }

    // 780 obf: bootstrap.bng.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5343);
    }

    // 780 obf: bootstrap.bng.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_2532;
        this.method_1788();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
