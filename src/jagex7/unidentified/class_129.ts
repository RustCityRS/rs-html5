import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 780 obf: bootstrap.jr
export interface class_129 {
    // 780 obf: bootstrap.jr._dpn
    method_1777(): number;

    // 780 obf: bootstrap.jr._vzz
    method_1774(): number;

    // 780 obf: bootstrap.jr._wab
    method_1772(arg0: unknown): void;

    // 780 obf: bootstrap.jr._dpp
    method_1771(): unknown;

    // 780 obf: bootstrap.jr._wad
    method_1783(arg0: unknown): void;

    // 780 obf: bootstrap.jr._dpr
    method_1142(): unknown;

    // 780 obf: bootstrap.jr._wae
    method_1775(arg0: number, arg1: number): void;

    // 780 obf: bootstrap.jr._elx
    method_1784(): number;

    // 780 obf: bootstrap.jr._wag
    method_1785(): number;

    // 780 obf: bootstrap.jr._wah
    method_1786(): number;

    // 780 obf: bootstrap.jr._waj
    method_1787(): number;

    // 780 obf: bootstrap.jr._wal
    method_1776(): number;

    // 780 obf: bootstrap.jr._dqr
    method_1781(arg0: {
        // 780 obf: bootstrap._iq
        method_607: () => void;
    }): void;

    // 780 obf: bootstrap.jr._dqt
    method_1788(): void;

    // 780 obf: bootstrap.jr.tidyup
    tidyup(): void;

    // 780 obf: bootstrap.jr.timeout
    timeout(): void;

    // 780 obf: bootstrap.jr.cancel
    cancel(): void;
    // 780 obf: bootstrap.jr.jobType
    jobType: number;
    // 780 obf: bootstrap.jr._dxd
    messageType: number;
    // 780 obf: bootstrap.jr.priority
    priority: unknown;
    // 780 obf: bootstrap.jr._vzy
    field_2276: number;
    // 780 obf: bootstrap.jr.status
    status: unknown;
    // 780 obf: bootstrap.jr._egr
    threadIndex: number;
    // 780 obf: bootstrap.jr._elk
    workerId: number;
    // 780 obf: bootstrap.jr._gvi
    field_2277: number;
    // 780 obf: bootstrap.jr._dpl
    field_2278: { method_607: () => void }[] | undefined;
}

// 780 obf: bootstrap.jr

// 780 obf: bootstrap.jr.a
const field_5162 = 2e3;
// 780 obf: bootstrap.jr.c
let field_5163 = 0;

// 780 obf: bootstrap.jr.<init>
// 780 obf: bootstrap.jr
export const class_129 = function class_129Initializer(this: class_129, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1530 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_2276 = field_5163++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_2277 = -1;
    this.field_2278 = undefined;
} as {
    // 780 obf: bootstrap.jr.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_129;

    // 780 obf: bootstrap.jr.<init>
    (this: class_129, arg0: number, arg1: number, arg2?: unknown): void;
    // 780 obf: bootstrap.jr.prototype
    prototype: Pick<
        class_129,
        | 'method_1777'
        | 'method_1774'
        | 'method_1772'
        | 'method_1771'
        | 'method_1783'
        | 'method_1142'
        | 'method_1775'
        | 'method_1784'
        | 'method_1785'
        | 'method_1786'
        | 'method_1787'
        | 'method_1776'
        | 'method_1781'
        | 'method_1788'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 780 obf: bootstrap.jr
class class_129Methods {
    // 780 obf: bootstrap.jr._dpn
    method_1777(this: class_129): number {
        return this.jobType;
    }

    // 780 obf: bootstrap.jr._vzz
    method_1774(this: class_129): number {
        return this.messageType;
    }

    // 780 obf: bootstrap.jr._wab
    method_1772(this: class_129, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_2183) {
            this.field_2277 = Date.now();
        }
    }

    // 780 obf: bootstrap.jr._dpp
    method_1771(this: class_129): unknown {
        return this.status;
    }

    // 780 obf: bootstrap.jr._wad
    method_1783(this: class_129, arg0: unknown): void {
        this.priority = arg0;
    }

    // 780 obf: bootstrap.jr._dpr
    method_1142(this: class_129): unknown {
        return this.priority;
    }

    // 780 obf: bootstrap.jr._wae
    method_1775(this: class_129, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 780 obf: bootstrap.jr._elx
    method_1784(this: class_129): number {
        return this.threadIndex;
    }

    // 780 obf: bootstrap.jr._wag
    method_1785(this: class_129): number {
        return this.workerId;
    }

    // 780 obf: bootstrap.jr._wah
    method_1786(this: class_129): number {
        return this.jobType;
    }

    // 780 obf: bootstrap.jr._waj
    method_1787(this: class_129): number {
        return this.field_2276;
    }

    // 780 obf: bootstrap.jr._wal
    method_1776(this: class_129): number {
        return Date.now() - this.field_2277;
    }

    // 780 obf: bootstrap.jr._dqr
    method_1781(
        this: class_129,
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

    // 780 obf: bootstrap.jr._dqt
    method_1788(this: class_129): void {
        if (this.field_2278 !== undefined) {
            for (let var1 = 0; var1 < this.field_2278.length; var1++) {
                this.field_2278[var1].method_607();
            }
            this.field_2278 = undefined;
        }
    }

    // 780 obf: bootstrap.jr.tidyup
    tidyup(this: class_129): void {
        setTimeout(this.timeout.bind(this), field_5162);
    }

    // 780 obf: bootstrap.jr.timeout
    timeout(this: class_129): void {
        this.status = AssetJobStatus.field_2186;
        this.method_1788();
    }

    // 780 obf: bootstrap.jr.cancel
    cancel(this: class_129): void {
        this.status = AssetJobStatus.field_2187;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_129.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
