import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 783 obf: bootstrap.bon
export interface class_54 {
    // 783 obf: bootstrap.bon._doq
    method_1766(): number;

    // 783 obf: bootstrap.bon._war
    method_1767(): number;

    // 783 obf: bootstrap.bon._wat
    method_1768(arg0: unknown): void;

    // 783 obf: bootstrap.bon._dou
    method_1769(): unknown;

    // 783 obf: bootstrap.bon._wau
    method_1770(arg0: unknown): void;

    // 783 obf: bootstrap.bon._dow
    method_1353(): unknown;

    // 783 obf: bootstrap.bon._waw
    method_1771(arg0: number, arg1: number): void;

    // 783 obf: bootstrap.bon._eld
    method_1772(): number;

    // 783 obf: bootstrap.bon._way
    method_1773(): number;

    // 783 obf: bootstrap.bon._waz
    method_1774(): number;

    // 783 obf: bootstrap.bon._wbb
    method_1775(): number;

    // 783 obf: bootstrap.bon._wbd
    method_1776(): number;

    // 783 obf: bootstrap.bon._dpx
    method_1777(arg0: {
        // 783 obf: bootstrap._it
        method_68: () => void;
    }): void;

    // 783 obf: bootstrap.bon._dpy
    method_1778(): void;

    // 783 obf: bootstrap.bon.tidyup
    tidyup(): void;

    // 783 obf: bootstrap.bon.timeout
    timeout(): void;

    // 783 obf: bootstrap.bon.cancel
    cancel(): void;
    // 783 obf: bootstrap.bon.jobType
    jobType: number;
    // 783 obf: bootstrap.bon._dwk
    messageType: number;
    // 783 obf: bootstrap.bon.priority
    priority: unknown;
    // 783 obf: bootstrap.bon._waq
    field_1761: number;
    // 783 obf: bootstrap.bon.status
    status: unknown;
    // 783 obf: bootstrap.bon._egf
    threadIndex: number;
    // 783 obf: bootstrap.bon._ekt
    workerId: number;
    // 783 obf: bootstrap.bon._guy
    field_1762: number;
    // 783 obf: bootstrap.bon._dop
    field_1763: { method_68: () => void }[] | undefined;
}

// 783 obf: bootstrap.bon

// 783 obf: bootstrap.bon.a
const field_5139 = 2e3;
// 783 obf: bootstrap.bon.c
let field_5140 = 0;

// 783 obf: bootstrap.bon.<init>
// 783 obf: bootstrap.bon
export const class_54 = function class_54Initializer(this: class_54, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1815 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_1761 = field_5140++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_1762 = -1;
    this.field_1763 = undefined;
} as {
    // 783 obf: bootstrap.bon.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_54;

    // 783 obf: bootstrap.bon.<init>
    (this: class_54, arg0: number, arg1: number, arg2?: unknown): void;
    // 783 obf: bootstrap.bon.prototype
    prototype: Pick<
        class_54,
        | 'method_1766'
        | 'method_1767'
        | 'method_1768'
        | 'method_1769'
        | 'method_1770'
        | 'method_1353'
        | 'method_1771'
        | 'method_1772'
        | 'method_1773'
        | 'method_1774'
        | 'method_1775'
        | 'method_1776'
        | 'method_1777'
        | 'method_1778'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 783 obf: bootstrap.bon
class class_54Methods {
    // 783 obf: bootstrap.bon._doq
    method_1766(this: class_54): number {
        return this.jobType;
    }

    // 783 obf: bootstrap.bon._war
    method_1767(this: class_54): number {
        return this.messageType;
    }

    // 783 obf: bootstrap.bon._wat
    method_1768(this: class_54, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_1746) {
            this.field_1762 = Date.now();
        }
    }

    // 783 obf: bootstrap.bon._dou
    method_1769(this: class_54): unknown {
        return this.status;
    }

    // 783 obf: bootstrap.bon._wau
    method_1770(this: class_54, arg0: unknown): void {
        this.priority = arg0;
    }

    // 783 obf: bootstrap.bon._dow
    method_1353(this: class_54): unknown {
        return this.priority;
    }

    // 783 obf: bootstrap.bon._waw
    method_1771(this: class_54, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 783 obf: bootstrap.bon._eld
    method_1772(this: class_54): number {
        return this.threadIndex;
    }

    // 783 obf: bootstrap.bon._way
    method_1773(this: class_54): number {
        return this.workerId;
    }

    // 783 obf: bootstrap.bon._waz
    method_1774(this: class_54): number {
        return this.jobType;
    }

    // 783 obf: bootstrap.bon._wbb
    method_1775(this: class_54): number {
        return this.field_1761;
    }

    // 783 obf: bootstrap.bon._wbd
    method_1776(this: class_54): number {
        return Date.now() - this.field_1762;
    }

    // 783 obf: bootstrap.bon._dpx
    method_1777(
        this: class_54,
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

    // 783 obf: bootstrap.bon._dpy
    method_1778(this: class_54): void {
        if (this.field_1763 !== undefined) {
            for (let var1 = 0; var1 < this.field_1763.length; var1++) {
                this.field_1763[var1].method_68();
            }
            this.field_1763 = undefined;
        }
    }

    // 783 obf: bootstrap.bon.tidyup
    tidyup(this: class_54): void {
        setTimeout(this.timeout.bind(this), field_5139);
    }

    // 783 obf: bootstrap.bon.timeout
    timeout(this: class_54): void {
        this.status = AssetJobStatus.field_1749;
        this.method_1778();
    }

    // 783 obf: bootstrap.bon.cancel
    cancel(this: class_54): void {
        this.status = AssetJobStatus.field_1750;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_54.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
