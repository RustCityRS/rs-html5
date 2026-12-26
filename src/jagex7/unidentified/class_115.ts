import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 822 obf: bootstrap.le
export interface class_115 {
    // 822 obf: bootstrap.le._drk
    method_1977(): number;

    // 822 obf: bootstrap.le._xge
    method_1978(): number;

    // 822 obf: bootstrap.le._qcc
    method_1979(arg0: unknown): void;

    // 822 obf: bootstrap.le._drm
    method_1420(): unknown;

    // 822 obf: bootstrap.le._xgf
    method_1980(arg0: unknown): void;

    // 822 obf: bootstrap.le._dro
    method_1058(): unknown;

    // 822 obf: bootstrap.le._xgh
    method_1981(arg0: number, arg1: number): void;

    // 822 obf: bootstrap.le._eqh
    method_1982(): number;

    // 822 obf: bootstrap.le._xgj
    method_1983(): number;

    // 822 obf: bootstrap.le._xgk
    method_1984(): number;

    // 822 obf: bootstrap.le._xgm
    method_1985(): number;

    // 822 obf: bootstrap.le._xgo
    method_1986(): number;

    // 822 obf: bootstrap.le._dsr
    method_1987(arg0: {
        // 822 obf: bootstrap._jk
        method_150: () => void;
    }): void;

    // 822 obf: bootstrap.le._dsu
    method_1988(): void;

    // 822 obf: bootstrap.le.tidyup
    tidyup(): void;

    // 822 obf: bootstrap.le.timeout
    timeout(): void;

    // 822 obf: bootstrap.le.cancel
    cancel(): void;
    // 822 obf: bootstrap.le.jobType
    jobType: number;
    // 822 obf: bootstrap.le._eat
    messageType: number;
    // 822 obf: bootstrap.le.priority
    priority: unknown;
    // 822 obf: bootstrap.le._xgc
    field_2039: number;
    // 822 obf: bootstrap.le.status
    status: unknown;
    // 822 obf: bootstrap.le._elk
    threadIndex: number;
    // 822 obf: bootstrap.le._epv
    workerId: number;
    // 822 obf: bootstrap.le._hbg
    field_2040: number;
    // 822 obf: bootstrap.le._dri
    field_2041: { method_150: () => void }[] | undefined;
}

// 822 obf: bootstrap.le

// 822 obf: bootstrap.le.a
const field_5470 = 2e3;
// 822 obf: bootstrap.le.c
let field_5471 = 0;

// 822 obf: bootstrap.le.<init>
// 822 obf: bootstrap.le
export const class_115 = function class_115Initializer(this: class_115, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1674 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_2039 = field_5471++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_2040 = -1;
    this.field_2041 = undefined;
} as {
    // 822 obf: bootstrap.le.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_115;

    // 822 obf: bootstrap.le.<init>
    (this: class_115, arg0: number, arg1: number, arg2?: unknown): void;
    // 822 obf: bootstrap.le.prototype
    prototype: Pick<
        class_115,
        | 'method_1977'
        | 'method_1978'
        | 'method_1979'
        | 'method_1420'
        | 'method_1980'
        | 'method_1058'
        | 'method_1981'
        | 'method_1982'
        | 'method_1983'
        | 'method_1984'
        | 'method_1985'
        | 'method_1986'
        | 'method_1987'
        | 'method_1988'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 822 obf: bootstrap.le
class class_115Methods {
    // 822 obf: bootstrap.le._drk
    method_1977(this: class_115): number {
        return this.jobType;
    }

    // 822 obf: bootstrap.le._xge
    method_1978(this: class_115): number {
        return this.messageType;
    }

    // 822 obf: bootstrap.le._qcc
    method_1979(this: class_115, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_1842) {
            this.field_2040 = Date.now();
        }
    }

    // 822 obf: bootstrap.le._drm
    method_1420(this: class_115): unknown {
        return this.status;
    }

    // 822 obf: bootstrap.le._xgf
    method_1980(this: class_115, arg0: unknown): void {
        this.priority = arg0;
    }

    // 822 obf: bootstrap.le._dro
    method_1058(this: class_115): unknown {
        return this.priority;
    }

    // 822 obf: bootstrap.le._xgh
    method_1981(this: class_115, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 822 obf: bootstrap.le._eqh
    method_1982(this: class_115): number {
        return this.threadIndex;
    }

    // 822 obf: bootstrap.le._xgj
    method_1983(this: class_115): number {
        return this.workerId;
    }

    // 822 obf: bootstrap.le._xgk
    method_1984(this: class_115): number {
        return this.jobType;
    }

    // 822 obf: bootstrap.le._xgm
    method_1985(this: class_115): number {
        return this.field_2039;
    }

    // 822 obf: bootstrap.le._xgo
    method_1986(this: class_115): number {
        return Date.now() - this.field_2040;
    }

    // 822 obf: bootstrap.le._dsr
    method_1987(
        this: class_115,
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

    // 822 obf: bootstrap.le._dsu
    method_1988(this: class_115): void {
        if (this.field_2041 !== undefined) {
            for (let var1 = 0; var1 < this.field_2041.length; var1++) {
                this.field_2041[var1].method_150();
            }
            this.field_2041 = undefined;
        }
    }

    // 822 obf: bootstrap.le.tidyup
    tidyup(this: class_115): void {
        setTimeout(this.timeout.bind(this), field_5470);
    }

    // 822 obf: bootstrap.le.timeout
    timeout(this: class_115): void {
        this.status = AssetJobStatus.field_2027;
        this.method_1988();
    }

    // 822 obf: bootstrap.le.cancel
    cancel(this: class_115): void {
        this.status = AssetJobStatus.field_2028;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_115.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
