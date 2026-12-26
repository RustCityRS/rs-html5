import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 783 obf: bootstrap.sl
export interface AssetJob2 {
    // 783 obf: bootstrap.sl._doq
    method_1766(): number;

    // 783 obf: bootstrap.sl._dos
    method_2143(): number;

    // 783 obf: bootstrap.sl._dou
    method_1769(): number;

    // 783 obf: bootstrap.sl._dow
    method_1353(): unknown;

    // 783 obf: bootstrap.sl._dox
    method_2144(): number | undefined;

    // 783 obf: bootstrap.sl._doy
    method_2145(): unknown;

    // 783 obf: bootstrap.sl._dpa
    method_1787(): number | undefined;

    // 783 obf: bootstrap.sl._dpc
    method_2146(): unknown;

    // 783 obf: bootstrap.sl._hy
    method_1350(): boolean;

    // 783 obf: bootstrap.sl._dpe
    method_2147(): boolean;

    // 783 obf: bootstrap.sl.cancel
    cancel(): void;

    // 783 obf: bootstrap.sl._dpg
    method_1785(): boolean;

    // 783 obf: bootstrap.sl._dpi
    method_2148(arg0?: unknown): never;

    // 783 obf: bootstrap.sl._dpj
    method_2149(arg0?: unknown): never;

    // 783 obf: bootstrap.sl._dpk
    method_2150(arg0?: unknown): never;

    // 783 obf: bootstrap.sl._dpl
    method_439(): void;

    // 783 obf: bootstrap.sl._dpm
    method_2151(): void;

    // 783 obf: bootstrap.sl._dpp
    method_2152(): void;

    // 783 obf: bootstrap.sl._dpt
    method_2153(): void;

    // 783 obf: bootstrap.sl._dpv
    method_2154(arg0: number, arg1: unknown): void;

    // 783 obf: bootstrap.sl._dpx
    method_1777(arg0: {
        // 783 obf: bootstrap._it
        method_68: () => void;
    }): void;

    // 783 obf: bootstrap.sl._dpy
    method_1778(): void;

    // 783 obf: bootstrap.sl.tidyup
    tidyup(): void;

    // 783 obf: bootstrap.sl.timeout
    timeout(): void;
    // 783 obf: bootstrap.sl.jobType
    jobType: number;
    // 783 obf: bootstrap.sl._dok
    field_2592: number;
    // 783 obf: bootstrap.sl.priority
    priority: unknown;
    // 783 obf: bootstrap.sl.status
    status: number;
    // 783 obf: bootstrap.sl._dol
    field_2593: number | undefined;
    // 783 obf: bootstrap.sl.result
    result: number | undefined;
    // 783 obf: bootstrap.sl._don
    field_2594: unknown;
    // 783 obf: bootstrap.sl._dop
    field_1763: { method_68: () => void }[] | undefined;
}

// 783 obf: bootstrap.sl

// 783 obf: bootstrap.sl.a
const field_5471 = 2e3;
// 783 obf: bootstrap.sl.d
let field_5472 = 0;
// 783 obf: bootstrap.sl.c
const field_5473 = false;

// 783 obf: bootstrap.sl.<init>
// 783 obf: bootstrap.sl
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('986 ');
    }
    this.jobType = arg0;
    this.field_2592 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_2593 = undefined;
    this.result = undefined;
    this.field_2594 = undefined;
    this.field_1763 = undefined;
} as {
    // 783 obf: bootstrap.sl.<init>
    new (arg0?: number, arg1?: number, arg2?: unknown): AssetJob2;

    // 783 obf: bootstrap.sl.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 783 obf: bootstrap.sl.prototype
    prototype: Pick<
        AssetJob2,
        | 'method_1766'
        | 'method_2143'
        | 'method_1769'
        | 'method_1353'
        | 'method_2144'
        | 'method_2145'
        | 'method_1787'
        | 'method_2146'
        | 'method_1350'
        | 'method_2147'
        | 'cancel'
        | 'method_1785'
        | 'method_2148'
        | 'method_2149'
        | 'method_2150'
        | 'method_439'
        | 'method_2151'
        | 'method_2152'
        | 'method_2153'
        | 'method_2154'
        | 'method_1777'
        | 'method_1778'
        | 'tidyup'
        | 'timeout'
    >;
};
// 783 obf: bootstrap.sl
class AssetJob2Methods {
    // 783 obf: bootstrap.sl._doq
    method_1766(this: AssetJob2): number {
        return this.jobType;
    }

    // 783 obf: bootstrap.sl._dos
    method_2143(this: AssetJob2): number {
        return this.field_2592;
    }

    // 783 obf: bootstrap.sl._dou
    method_1769(this: AssetJob2): number {
        return this.status;
    }

    // 783 obf: bootstrap.sl._dow
    method_1353(this: AssetJob2): unknown {
        return this.priority;
    }

    // 783 obf: bootstrap.sl._dox
    method_2144(this: AssetJob2): number | undefined {
        return this.field_2593;
    }

    // 783 obf: bootstrap.sl._doy
    method_2145(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 783 obf: bootstrap.sl._dpa
    method_1787(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 783 obf: bootstrap.sl._dpc
    method_2146(this: AssetJob2): unknown {
        return this.field_2594;
    }

    // 783 obf: bootstrap.sl._hy
    method_1350(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 783 obf: bootstrap.sl._dpe
    method_2147(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_2588;
    }

    // 783 obf: bootstrap.sl.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_1778();
    }

    // 783 obf: bootstrap.sl._dpg
    method_1785(): boolean {
        throw new Error('987 ');
    }

    // 783 obf: bootstrap.sl._dpi
    method_2148(arg0?: unknown): never {
        throw new Error('988 ');
    }

    // 783 obf: bootstrap.sl._dpj
    method_2149(arg0?: unknown): never {
        throw new Error('989 ');
    }

    // 783 obf: bootstrap.sl._dpk
    method_2150(arg0?: unknown): never {
        throw new Error('990 ');
    }

    // 783 obf: bootstrap.sl._dpl
    method_439(this: AssetJob2): void {
        this.cancel();
    }

    // 783 obf: bootstrap.sl._dpm
    method_2151(this: AssetJob2): void {
        this.field_2593 = field_5472++;
        if (field_5472 > 65535) {
            field_5472 = 0;
        }
        this.status = AssetJobStatus2.field_1745;
    }

    // 783 obf: bootstrap.sl._dpp
    method_2152(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_2591;
    }

    // 783 obf: bootstrap.sl._dpt
    method_2153(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1746;
    }

    // 783 obf: bootstrap.sl._dpv
    method_2154(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_2594 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 783 obf: bootstrap.sl._dpx
    method_1777(
        this: AssetJob2,
        arg0: {
            // 783 obf: bootstrap._it
            method_68: () => void;
        }
    ): void {
        if (this.field_1763 === undefined) {
            this.field_1763 = new Array<{ method_68: () => void }>(1);
            this.field_1763[0] = arg0;
        } else {
            this.field_1763.push(arg0);
        }
    }

    // 783 obf: bootstrap.sl._dpy
    method_1778(this: AssetJob2): void {
        if (this.field_1763 !== undefined) {
            for (let var1 = 0; var1 < this.field_1763.length; var1++) {
                this.field_1763[var1].method_68();
            }
            this.field_1763 = undefined;
        }
    }

    // 783 obf: bootstrap.sl.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_5471);
    }

    // 783 obf: bootstrap.sl.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_2590;
        this.method_1778();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
