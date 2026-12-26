import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 855 obf: bootstrap.bgj
export interface AssetJob2<TResult = unknown> {
    // 855 obf: bootstrap.bgj._don
    method_1784(): number;

    // 855 obf: bootstrap.bgj._dop
    method_1955(): number;

    // 855 obf: bootstrap.bgj._dor
    method_1507(): number;

    // 855 obf: bootstrap.bgj._dos
    method_235(): unknown;

    // 855 obf: bootstrap.bgj._dou
    method_1956(): number | undefined;

    // 855 obf: bootstrap.bgj._dov
    method_1957(): unknown;

    // 855 obf: bootstrap.bgj._dow
    method_1806(): number | undefined;

    // 855 obf: bootstrap.bgj._doy
    method_1958(): TResult | undefined;

    // 855 obf: bootstrap.bgj._ic
    method_1053(): boolean;

    // 855 obf: bootstrap.bgj._doz
    method_1959(): boolean;

    // 855 obf: bootstrap.bgj.cancel
    cancel(): void;

    // 855 obf: bootstrap.bgj._dpb
    method_1804(): boolean;

    // 855 obf: bootstrap.bgj._dpd
    method_1954(arg0?: unknown): never;

    // 855 obf: bootstrap.bgj._dpf
    method_1960(arg0?: unknown): never;

    // 855 obf: bootstrap.bgj._dph
    method_1961(arg0?: unknown): never;

    // 855 obf: bootstrap.bgj._dpj
    method_1552(): void;

    // 855 obf: bootstrap.bgj._dpl
    method_1962(): void;

    // 855 obf: bootstrap.bgj._dpo
    method_1963(): void;

    // 855 obf: bootstrap.bgj._dpq
    method_1964(): void;

    // 855 obf: bootstrap.bgj._dpt
    method_1965(arg0: number, arg1: unknown): void;

    // 855 obf: bootstrap.bgj._dpu
    method_1794(arg0: {
        // 855 obf: bootstrap._jd
        method_93: () => void;
    }): void;

    // 855 obf: bootstrap.bgj._dpv
    method_1795(): void;

    // 855 obf: bootstrap.bgj.tidyup
    tidyup(): void;

    // 855 obf: bootstrap.bgj.timeout
    timeout(): void;
    // 855 obf: bootstrap.bgj.jobType
    jobType: number;
    // 855 obf: bootstrap.bgj._dog
    field_2163: number;
    // 855 obf: bootstrap.bgj.priority
    priority: unknown;
    // 855 obf: bootstrap.bgj.status
    status: number;
    // 855 obf: bootstrap.bgj._doh
    field_2164: number | undefined;
    // 855 obf: bootstrap.bgj.result
    result: number | undefined;
    // 855 obf: bootstrap.bgj._doj
    field_2165: TResult | undefined;
    // 855 obf: bootstrap.bgj._dok
    field_2080: { method_93: () => void }[] | undefined;
}

// 855 obf: bootstrap.bgj

// 855 obf: bootstrap.bgj.a
const field_5676 = 2e3;
// 855 obf: bootstrap.bgj.d
let field_5677 = 0;
// 855 obf: bootstrap.bgj.c
const field_5678 = false;

// 855 obf: bootstrap.bgj.<init>
// 855 obf: bootstrap.bgj
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('875 ');
    }
    this.jobType = arg0;
    this.field_2163 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_2164 = undefined;
    this.result = undefined;
    this.field_2165 = undefined;
    this.field_2080 = undefined;
} as {
    // 855 obf: bootstrap.bgj.<init>
    new <TResult = unknown>(arg0?: number, arg1?: number, arg2?: unknown): AssetJob2<TResult>;

    // 855 obf: bootstrap.bgj.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 855 obf: bootstrap.bgj.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_1784'
        | 'method_1955'
        | 'method_1507'
        | 'method_235'
        | 'method_1956'
        | 'method_1957'
        | 'method_1806'
        | 'method_1958'
        | 'method_1053'
        | 'method_1959'
        | 'cancel'
        | 'method_1804'
        | 'method_1954'
        | 'method_1960'
        | 'method_1961'
        | 'method_1552'
        | 'method_1962'
        | 'method_1963'
        | 'method_1964'
        | 'method_1965'
        | 'method_1794'
        | 'method_1795'
        | 'tidyup'
        | 'timeout'
    >;
};
// 855 obf: bootstrap.bgj
class AssetJob2Methods {
    // 855 obf: bootstrap.bgj._don
    method_1784(this: AssetJob2): number {
        return this.jobType;
    }

    // 855 obf: bootstrap.bgj._dop
    method_1955(this: AssetJob2): number {
        return this.field_2163;
    }

    // 855 obf: bootstrap.bgj._dor
    method_1507(this: AssetJob2): number {
        return this.status;
    }

    // 855 obf: bootstrap.bgj._dos
    method_235(this: AssetJob2): unknown {
        return this.priority;
    }

    // 855 obf: bootstrap.bgj._dou
    method_1956(this: AssetJob2): number | undefined {
        return this.field_2164;
    }

    // 855 obf: bootstrap.bgj._dov
    method_1957(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 855 obf: bootstrap.bgj._dow
    method_1806(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 855 obf: bootstrap.bgj._doy
    method_1958(this: AssetJob2): unknown {
        return this.field_2165;
    }

    // 855 obf: bootstrap.bgj._ic
    method_1053(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 855 obf: bootstrap.bgj._doz
    method_1959(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_2159;
    }

    // 855 obf: bootstrap.bgj.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_1795();
    }

    // 855 obf: bootstrap.bgj._dpb
    method_1804(): boolean {
        throw new Error('876 ');
    }

    // 855 obf: bootstrap.bgj._dpd
    method_1954(arg0?: unknown): never {
        throw new Error('877 ');
    }

    // 855 obf: bootstrap.bgj._dpf
    method_1960(arg0?: unknown): never {
        throw new Error('878 ');
    }

    // 855 obf: bootstrap.bgj._dph
    method_1961(arg0?: unknown): never {
        throw new Error('879 ');
    }

    // 855 obf: bootstrap.bgj._dpj
    method_1552(this: AssetJob2): void {
        this.cancel();
    }

    // 855 obf: bootstrap.bgj._dpl
    method_1962(this: AssetJob2): void {
        this.field_2164 = field_5677++;
        if (field_5677 > 65535) {
            field_5677 = 0;
        }
        this.status = AssetJobStatus2.field_2072;
    }

    // 855 obf: bootstrap.bgj._dpo
    method_1963(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2162;
    }

    // 855 obf: bootstrap.bgj._dpq
    method_1964(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2073;
    }

    // 855 obf: bootstrap.bgj._dpt
    method_1965(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_2165 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 855 obf: bootstrap.bgj._dpu
    method_1794(
        this: AssetJob2,
        arg0: {
            // 855 obf: bootstrap._jd
            method_93: () => void;
        }
    ): void {
        if (this.field_2080 === undefined) {
            this.field_2080 = new Array<{ method_93: () => void }>(1);
            this.field_2080[0] = arg0;
        } else {
            this.field_2080.push(arg0);
        }
    }

    // 855 obf: bootstrap.bgj._dpv
    method_1795(this: AssetJob2): void {
        if (this.field_2080 !== undefined) {
            for (let var1 = 0; var1 < this.field_2080.length; var1++) {
                this.field_2080[var1].method_93();
            }
            this.field_2080 = undefined;
        }
    }

    // 855 obf: bootstrap.bgj.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5676);
    }

    // 855 obf: bootstrap.bgj.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_2161;
        this.method_1795();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
