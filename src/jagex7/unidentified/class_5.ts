import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 855 obf: bootstrap.bby
export interface class_5 {
    // 855 obf: bootstrap.bby._don
    method_1784(): number;

    // 855 obf: bootstrap.bby._xvb
    method_1785(): number;

    // 855 obf: bootstrap.bby._qle
    method_1786(arg0: unknown): void;

    // 855 obf: bootstrap.bby._dor
    method_1507(): unknown;

    // 855 obf: bootstrap.bby._xvd
    method_1787(arg0: unknown): void;

    // 855 obf: bootstrap.bby._dos
    method_235(): unknown;

    // 855 obf: bootstrap.bby._xvf
    method_1788(arg0: number, arg1: number): void;

    // 855 obf: bootstrap.bby._enf
    method_1789(): number;

    // 855 obf: bootstrap.bby._xvg
    method_1790(): number;

    // 855 obf: bootstrap.bby._xvh
    method_1791(): number;

    // 855 obf: bootstrap.bby._xvj
    method_1792(): number;

    // 855 obf: bootstrap.bby._xvl
    method_1793(): number;

    // 855 obf: bootstrap.bby._dpu
    method_1794(arg0: {
        // 855 obf: bootstrap._jd
        method_93: () => void;
    }): void;

    // 855 obf: bootstrap.bby._dpv
    method_1795(): void;

    // 855 obf: bootstrap.bby.tidyup
    tidyup(): void;

    // 855 obf: bootstrap.bby.timeout
    timeout(): void;

    // 855 obf: bootstrap.bby.cancel
    cancel(): void;
    // 855 obf: bootstrap.bby.jobType
    jobType: number;
    // 855 obf: bootstrap.bby._dxo
    messageType: number;
    // 855 obf: bootstrap.bby.priority
    priority: unknown;
    // 855 obf: bootstrap.bby._xva
    field_2078: number;
    // 855 obf: bootstrap.bby.status
    status: unknown;
    // 855 obf: bootstrap.bby._eic
    threadIndex: number;
    // 855 obf: bootstrap.bby._emr
    workerId: number;
    // 855 obf: bootstrap.bby._hbw
    field_2079: number;
    // 855 obf: bootstrap.bby._dok
    field_2080: { method_93: () => void }[] | undefined;
}

// 855 obf: bootstrap.bby

// 855 obf: bootstrap.bby.a
const field_5617 = 2e3;
// 855 obf: bootstrap.bby.c
let field_5618 = 0;

// 855 obf: bootstrap.bby.<init>
// 855 obf: bootstrap.bby
export const class_5 = function class_5Initializer(this: class_5, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1744 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_2078 = field_5618++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_2079 = -1;
    this.field_2080 = undefined;
} as {
    // 855 obf: bootstrap.bby.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_5;

    // 855 obf: bootstrap.bby.<init>
    (this: class_5, arg0: number, arg1: number, arg2?: unknown): void;
    // 855 obf: bootstrap.bby.prototype
    prototype: Pick<
        class_5,
        | 'method_1784'
        | 'method_1785'
        | 'method_1786'
        | 'method_1507'
        | 'method_1787'
        | 'method_235'
        | 'method_1788'
        | 'method_1789'
        | 'method_1790'
        | 'method_1791'
        | 'method_1792'
        | 'method_1793'
        | 'method_1794'
        | 'method_1795'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 855 obf: bootstrap.bby
class class_5Methods {
    // 855 obf: bootstrap.bby._don
    method_1784(this: class_5): number {
        return this.jobType;
    }

    // 855 obf: bootstrap.bby._xvb
    method_1785(this: class_5): number {
        return this.messageType;
    }

    // 855 obf: bootstrap.bby._qle
    method_1786(this: class_5, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_2073) {
            this.field_2079 = Date.now();
        }
    }

    // 855 obf: bootstrap.bby._dor
    method_1507(this: class_5): unknown {
        return this.status;
    }

    // 855 obf: bootstrap.bby._xvd
    method_1787(this: class_5, arg0: unknown): void {
        this.priority = arg0;
    }

    // 855 obf: bootstrap.bby._dos
    method_235(this: class_5): unknown {
        return this.priority;
    }

    // 855 obf: bootstrap.bby._xvf
    method_1788(this: class_5, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 855 obf: bootstrap.bby._enf
    method_1789(this: class_5): number {
        return this.threadIndex;
    }

    // 855 obf: bootstrap.bby._xvg
    method_1790(this: class_5): number {
        return this.workerId;
    }

    // 855 obf: bootstrap.bby._xvh
    method_1791(this: class_5): number {
        return this.jobType;
    }

    // 855 obf: bootstrap.bby._xvj
    method_1792(this: class_5): number {
        return this.field_2078;
    }

    // 855 obf: bootstrap.bby._xvl
    method_1793(this: class_5): number {
        return Date.now() - this.field_2079;
    }

    // 855 obf: bootstrap.bby._dpu
    method_1794(
        this: class_5,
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

    // 855 obf: bootstrap.bby._dpv
    method_1795(this: class_5): void {
        if (this.field_2080 !== undefined) {
            for (let var1 = 0; var1 < this.field_2080.length; var1++) {
                this.field_2080[var1].method_93();
            }
            this.field_2080 = undefined;
        }
    }

    // 855 obf: bootstrap.bby.tidyup
    tidyup(this: class_5): void {
        setTimeout(this.timeout.bind(this), field_5617);
    }

    // 855 obf: bootstrap.bby.timeout
    timeout(this: class_5): void {
        this.status = AssetJobStatus.field_2076;
        this.method_1795();
    }

    // 855 obf: bootstrap.bby.cancel
    cancel(this: class_5): void {
        this.status = AssetJobStatus.field_2077;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_5.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
