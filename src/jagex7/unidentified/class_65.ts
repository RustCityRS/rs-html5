import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 831 obf: bootstrap.bwu
export interface class_65 {
    // 831 obf: bootstrap.bwu._drl
    method_1967(): number;

    // 831 obf: bootstrap.bwu._xql
    method_1964(): number;

    // 831 obf: bootstrap.bwu._qjj
    method_1962(arg0: unknown): void;

    // 831 obf: bootstrap.bwu._drp
    method_1202(): unknown;

    // 831 obf: bootstrap.bwu._xqm
    method_1989(arg0: unknown): void;

    // 831 obf: bootstrap.bwu._drr
    method_1227(): unknown;

    // 831 obf: bootstrap.bwu._xqn
    method_1965(arg0: number, arg1: number): void;

    // 831 obf: bootstrap.bwu._eqy
    method_1990(): number;

    // 831 obf: bootstrap.bwu._xqp
    method_1991(): number;

    // 831 obf: bootstrap.bwu._xqr
    method_1992(): number;

    // 831 obf: bootstrap.bwu._xqt
    method_1993(): number;

    // 831 obf: bootstrap.bwu._xqv
    method_1966(): number;

    // 831 obf: bootstrap.bwu._dsq
    method_1971(arg0: {
        // 831 obf: bootstrap._je
        method_420: () => void;
    }): void;

    // 831 obf: bootstrap.bwu._dss
    method_1994(): void;

    // 831 obf: bootstrap.bwu.tidyup
    tidyup(): void;

    // 831 obf: bootstrap.bwu.timeout
    timeout(): void;

    // 831 obf: bootstrap.bwu.cancel
    cancel(): void;
    // 831 obf: bootstrap.bwu.jobType
    jobType: number;
    // 831 obf: bootstrap.bwu._eay
    messageType: number;
    // 831 obf: bootstrap.bwu.priority
    priority: unknown;
    // 831 obf: bootstrap.bwu._xqj
    field_2466: number;
    // 831 obf: bootstrap.bwu.status
    status: unknown;
    // 831 obf: bootstrap.bwu._elr
    threadIndex: number;
    // 831 obf: bootstrap.bwu._eqk
    workerId: number;
    // 831 obf: bootstrap.bwu._hdn
    field_2467: number;
    // 831 obf: bootstrap.bwu._drk
    field_2468: { method_420: () => void }[] | undefined;
}

// 831 obf: bootstrap.bwu

// 831 obf: bootstrap.bwu.a
const field_5611 = 2e3;
// 831 obf: bootstrap.bwu.c
let field_5612 = 0;

// 831 obf: bootstrap.bwu.<init>
// 831 obf: bootstrap.bwu
export const class_65 = function class_65Initializer(this: class_65, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('936 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_2466 = field_5612++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_2467 = -1;
    this.field_2468 = undefined;
} as {
    // 831 obf: bootstrap.bwu.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_65;

    // 831 obf: bootstrap.bwu.<init>
    (this: class_65, arg0: number, arg1: number, arg2?: unknown): void;
    // 831 obf: bootstrap.bwu.prototype
    prototype: Pick<
        class_65,
        | 'method_1967'
        | 'method_1964'
        | 'method_1962'
        | 'method_1202'
        | 'method_1989'
        | 'method_1227'
        | 'method_1965'
        | 'method_1990'
        | 'method_1991'
        | 'method_1992'
        | 'method_1993'
        | 'method_1966'
        | 'method_1971'
        | 'method_1994'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 831 obf: bootstrap.bwu
class class_65Methods {
    // 831 obf: bootstrap.bwu._drl
    method_1967(this: class_65): number {
        return this.jobType;
    }

    // 831 obf: bootstrap.bwu._xql
    method_1964(this: class_65): number {
        return this.messageType;
    }

    // 831 obf: bootstrap.bwu._qjj
    method_1962(this: class_65, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_2443) {
            this.field_2467 = Date.now();
        }
    }

    // 831 obf: bootstrap.bwu._drp
    method_1202(this: class_65): unknown {
        return this.status;
    }

    // 831 obf: bootstrap.bwu._xqm
    method_1989(this: class_65, arg0: unknown): void {
        this.priority = arg0;
    }

    // 831 obf: bootstrap.bwu._drr
    method_1227(this: class_65): unknown {
        return this.priority;
    }

    // 831 obf: bootstrap.bwu._xqn
    method_1965(this: class_65, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 831 obf: bootstrap.bwu._eqy
    method_1990(this: class_65): number {
        return this.threadIndex;
    }

    // 831 obf: bootstrap.bwu._xqp
    method_1991(this: class_65): number {
        return this.workerId;
    }

    // 831 obf: bootstrap.bwu._xqr
    method_1992(this: class_65): number {
        return this.jobType;
    }

    // 831 obf: bootstrap.bwu._xqt
    method_1993(this: class_65): number {
        return this.field_2466;
    }

    // 831 obf: bootstrap.bwu._xqv
    method_1966(this: class_65): number {
        return Date.now() - this.field_2467;
    }

    // 831 obf: bootstrap.bwu._dsq
    method_1971(
        this: class_65,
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

    // 831 obf: bootstrap.bwu._dss
    method_1994(this: class_65): void {
        if (this.field_2468 !== undefined) {
            for (let var1 = 0; var1 < this.field_2468.length; var1++) {
                this.field_2468[var1].method_420();
            }
            this.field_2468 = undefined;
        }
    }

    // 831 obf: bootstrap.bwu.tidyup
    tidyup(this: class_65): void {
        setTimeout(this.timeout.bind(this), field_5611);
    }

    // 831 obf: bootstrap.bwu.timeout
    timeout(this: class_65): void {
        this.status = AssetJobStatus.field_2446;
        this.method_1994();
    }

    // 831 obf: bootstrap.bwu.cancel
    cancel(this: class_65): void {
        this.status = AssetJobStatus.field_2447;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_65.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
