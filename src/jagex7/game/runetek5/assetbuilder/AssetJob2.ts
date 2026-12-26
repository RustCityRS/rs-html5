import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 822 obf: bootstrap.bnc
export interface AssetJob2 {
    // 822 obf: bootstrap.bnc._drk
    method_1977(): number;

    // 822 obf: bootstrap.bnc._drl
    method_2043(): number;

    // 822 obf: bootstrap.bnc._drm
    method_1420(): number;

    // 822 obf: bootstrap.bnc._dro
    method_1058(): unknown;

    // 822 obf: bootstrap.bnc._drq
    method_2044(): number | undefined;

    // 822 obf: bootstrap.bnc._drs
    method_2045(): unknown;

    // 822 obf: bootstrap.bnc._drt
    method_1991(): number | undefined;

    // 822 obf: bootstrap.bnc._dru
    method_2046(): unknown;

    // 822 obf: bootstrap.bnc._ic
    method_1044(): boolean;

    // 822 obf: bootstrap.bnc._drw
    method_2047(): boolean;

    // 822 obf: bootstrap.bnc.cancel
    cancel(): void;

    // 822 obf: bootstrap.bnc._dry
    method_1989(): boolean;

    // 822 obf: bootstrap.bnc._drz
    method_2048(arg0?: unknown): never;

    // 822 obf: bootstrap.bnc._dsa
    method_2049(arg0?: unknown): never;

    // 822 obf: bootstrap.bnc._dsc
    method_2050(arg0?: unknown): never;

    // 822 obf: bootstrap.bnc._dsd
    method_1405(): void;

    // 822 obf: bootstrap.bnc._dsf
    method_2051(): void;

    // 822 obf: bootstrap.bnc._dsi
    method_2052(): void;

    // 822 obf: bootstrap.bnc._dsl
    method_2053(): void;

    // 822 obf: bootstrap.bnc._dsp
    method_2054(arg0: number, arg1: unknown): void;

    // 822 obf: bootstrap.bnc._dsr
    method_1987(arg0: {
        // 822 obf: bootstrap._jk
        method_150: () => void;
    }): void;

    // 822 obf: bootstrap.bnc._dsu
    method_1988(): void;

    // 822 obf: bootstrap.bnc.tidyup
    tidyup(): void;

    // 822 obf: bootstrap.bnc.timeout
    timeout(): void;
    // 822 obf: bootstrap.bnc.jobType
    jobType: number;
    // 822 obf: bootstrap.bnc._drd
    field_2097: number;
    // 822 obf: bootstrap.bnc.priority
    priority: unknown;
    // 822 obf: bootstrap.bnc.status
    status: number;
    // 822 obf: bootstrap.bnc._drf
    field_2098: number | undefined;
    // 822 obf: bootstrap.bnc.result
    result: number | undefined;
    // 822 obf: bootstrap.bnc._drg
    field_2099: unknown;
    // 822 obf: bootstrap.bnc._dri
    field_2041: { method_150: () => void }[] | undefined;
}

// 822 obf: bootstrap.bnc

// 822 obf: bootstrap.bnc.a
const field_5490 = 2e3;
// 822 obf: bootstrap.bnc.d
let field_5491 = 0;
// 822 obf: bootstrap.bnc.c
const field_5492 = false;

// 822 obf: bootstrap.bnc.<init>
// 822 obf: bootstrap.bnc
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('821 ');
    }
    this.jobType = arg0;
    this.field_2097 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_2098 = undefined;
    this.result = undefined;
    this.field_2099 = undefined;
    this.field_2041 = undefined;
} as {
    // 822 obf: bootstrap.bnc.<init>
    new (arg0?: number, arg1?: number, arg2?: unknown): AssetJob2;

    // 822 obf: bootstrap.bnc.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 822 obf: bootstrap.bnc.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_1977'
        | 'method_2043'
        | 'method_1420'
        | 'method_1058'
        | 'method_2044'
        | 'method_2045'
        | 'method_1991'
        | 'method_2046'
        | 'method_1044'
        | 'method_2047'
        | 'cancel'
        | 'method_1989'
        | 'method_2048'
        | 'method_2049'
        | 'method_2050'
        | 'method_1405'
        | 'method_2051'
        | 'method_2052'
        | 'method_2053'
        | 'method_2054'
        | 'method_1987'
        | 'method_1988'
        | 'tidyup'
        | 'timeout'
    >;
};
// 822 obf: bootstrap.bnc
class AssetJob2Methods {
    // 822 obf: bootstrap.bnc._drk
    method_1977(this: AssetJob2): number {
        return this.jobType;
    }

    // 822 obf: bootstrap.bnc._drl
    method_2043(this: AssetJob2): number {
        return this.field_2097;
    }

    // 822 obf: bootstrap.bnc._drm
    method_1420(this: AssetJob2): number {
        return this.status;
    }

    // 822 obf: bootstrap.bnc._dro
    method_1058(this: AssetJob2): unknown {
        return this.priority;
    }

    // 822 obf: bootstrap.bnc._drq
    method_2044(this: AssetJob2): number | undefined {
        return this.field_2098;
    }

    // 822 obf: bootstrap.bnc._drs
    method_2045(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 822 obf: bootstrap.bnc._drt
    method_1991(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 822 obf: bootstrap.bnc._dru
    method_2046(this: AssetJob2): unknown {
        return this.field_2099;
    }

    // 822 obf: bootstrap.bnc._ic
    method_1044(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 822 obf: bootstrap.bnc._drw
    method_2047(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_1859;
    }

    // 822 obf: bootstrap.bnc.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_1988();
    }

    // 822 obf: bootstrap.bnc._dry
    method_1989(): boolean {
        throw new Error('822 ');
    }

    // 822 obf: bootstrap.bnc._drz
    method_2048(arg0?: unknown): never {
        throw new Error('823 ');
    }

    // 822 obf: bootstrap.bnc._dsa
    method_2049(arg0?: unknown): never {
        throw new Error('824 ');
    }

    // 822 obf: bootstrap.bnc._dsc
    method_2050(arg0?: unknown): never {
        throw new Error('825 ');
    }

    // 822 obf: bootstrap.bnc._dsd
    method_1405(this: AssetJob2): void {
        this.cancel();
    }

    // 822 obf: bootstrap.bnc._dsf
    method_2051(this: AssetJob2): void {
        this.field_2098 = field_5491++;
        if (field_5491 > 65535) {
            field_5491 = 0;
        }
        this.status = AssetJobStatus2.field_1840;
    }

    // 822 obf: bootstrap.bnc._dsi
    method_2052(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1841;
    }

    // 822 obf: bootstrap.bnc._dsl
    method_2053(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1842;
    }

    // 822 obf: bootstrap.bnc._dsp
    method_2054(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_2099 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 822 obf: bootstrap.bnc._dsr
    method_1987(
        this: AssetJob2,
        arg0: {
            // 822 obf: bootstrap._jk
            method_150: () => void;
        }
    ): void {
        if (this.field_2041 === undefined) {
            this.field_2041 = new Array<{ method_150: () => void }>(1);
            this.field_2041[0] = arg0;
        } else {
            this.field_2041.push(arg0);
        }
    }

    // 822 obf: bootstrap.bnc._dsu
    method_1988(this: AssetJob2): void {
        if (this.field_2041 !== undefined) {
            for (let var1 = 0; var1 < this.field_2041.length; var1++) {
                this.field_2041[var1].method_150();
            }
            this.field_2041 = undefined;
        }
    }

    // 822 obf: bootstrap.bnc.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5490);
    }

    // 822 obf: bootstrap.bnc.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_1861;
        this.method_1988();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
