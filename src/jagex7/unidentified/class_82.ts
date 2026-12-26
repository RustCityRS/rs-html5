import { AssetJobStatus } from '../game/runetek5/assetbuilder/AssetJobStatus';

// 854 obf: bootstrap.cbj
export interface class_82 {
    // 854 obf: bootstrap.cbj._dpi
    method_971(): number;

    // 854 obf: bootstrap.cbj._xum
    method_972(): number;

    // 854 obf: bootstrap.cbj._qlc
    method_973(arg0: unknown): void;

    // 854 obf: bootstrap.cbj._dpl
    method_974(): unknown;

    // 854 obf: bootstrap.cbj._xun
    method_975(arg0: unknown): void;

    // 854 obf: bootstrap.cbj._dpn
    method_976(): unknown;

    // 854 obf: bootstrap.cbj._xup
    method_977(arg0: number, arg1: number): void;

    // 854 obf: bootstrap.cbj._eoj
    method_978(): number;

    // 854 obf: bootstrap.cbj._xur
    method_979(): number;

    // 854 obf: bootstrap.cbj._xus
    method_980(): number;

    // 854 obf: bootstrap.cbj._xut
    method_981(): number;

    // 854 obf: bootstrap.cbj._xuu
    method_982(): number;

    // 854 obf: bootstrap.cbj._dqn
    method_983(arg0: {
        // 854 obf: bootstrap._jl
        method_302: () => void;
    }): void;

    // 854 obf: bootstrap.cbj._dqo
    method_984(): void;

    // 854 obf: bootstrap.cbj.tidyup
    tidyup(): void;

    // 854 obf: bootstrap.cbj.timeout
    timeout(): void;

    // 854 obf: bootstrap.cbj.cancel
    cancel(): void;
    // 854 obf: bootstrap.cbj.jobType
    jobType: number;
    // 854 obf: bootstrap.cbj._dyd
    messageType: number;
    // 854 obf: bootstrap.cbj.priority
    priority: unknown;
    // 854 obf: bootstrap.cbj._xuk
    field_1005: number;
    // 854 obf: bootstrap.cbj.status
    status: unknown;
    // 854 obf: bootstrap.cbj._eja
    threadIndex: number;
    // 854 obf: bootstrap.cbj._env
    workerId: number;
    // 854 obf: bootstrap.cbj._hbk
    field_1006: number;
    // 854 obf: bootstrap.cbj._dpg
    field_1007: { method_302: () => void }[] | undefined;
}

// 854 obf: bootstrap.cbj

// 854 obf: bootstrap.cbj.a
const field_4848 = 2e3;
// 854 obf: bootstrap.cbj.c
let field_4849 = 0;

// 854 obf: bootstrap.cbj.<init>
// 854 obf: bootstrap.cbj
export const class_82 = function class_82Initializer(this: class_82, arg0: number, arg1: number, arg2?: unknown): void {
    if (arg0 === undefined || arg2 === undefined) {
        throw new Error('1953 ');
    }
    this.jobType = arg0;
    this.messageType = arg1;
    this.priority = arg2;
    this.field_1005 = field_4849++;
    this.status = AssetJobStatus.CREATED;
    this.threadIndex = -1;
    this.workerId = -1;
    this.field_1006 = -1;
    this.field_1007 = undefined;
} as {
    // 854 obf: bootstrap.cbj.<init>
    new (arg0: number, arg1: number, arg2?: unknown): class_82;

    // 854 obf: bootstrap.cbj.<init>
    (this: class_82, arg0: number, arg1: number, arg2?: unknown): void;
    // 854 obf: bootstrap.cbj.prototype
    prototype: Pick<
        class_82,
        | 'method_971'
        | 'method_972'
        | 'method_973'
        | 'method_974'
        | 'method_975'
        | 'method_976'
        | 'method_977'
        | 'method_978'
        | 'method_979'
        | 'method_980'
        | 'method_981'
        | 'method_982'
        | 'method_983'
        | 'method_984'
        | 'tidyup'
        | 'timeout'
        | 'cancel'
    >;
};
// 854 obf: bootstrap.cbj
class class_82Methods {
    // 854 obf: bootstrap.cbj._dpi
    method_971(this: class_82): number {
        return this.jobType;
    }

    // 854 obf: bootstrap.cbj._xum
    method_972(this: class_82): number {
        return this.messageType;
    }

    // 854 obf: bootstrap.cbj._qlc
    method_973(this: class_82, arg0: unknown): void {
        this.status = arg0;
        if (this.status === AssetJobStatus.field_1000) {
            this.field_1006 = Date.now();
        }
    }

    // 854 obf: bootstrap.cbj._dpl
    method_974(this: class_82): unknown {
        return this.status;
    }

    // 854 obf: bootstrap.cbj._xun
    method_975(this: class_82, arg0: unknown): void {
        this.priority = arg0;
    }

    // 854 obf: bootstrap.cbj._dpn
    method_976(this: class_82): unknown {
        return this.priority;
    }

    // 854 obf: bootstrap.cbj._xup
    method_977(this: class_82, arg0: number, arg1: number): void {
        this.threadIndex = arg0;
        this.workerId = arg1;
    }

    // 854 obf: bootstrap.cbj._eoj
    method_978(this: class_82): number {
        return this.threadIndex;
    }

    // 854 obf: bootstrap.cbj._xur
    method_979(this: class_82): number {
        return this.workerId;
    }

    // 854 obf: bootstrap.cbj._xus
    method_980(this: class_82): number {
        return this.jobType;
    }

    // 854 obf: bootstrap.cbj._xut
    method_981(this: class_82): number {
        return this.field_1005;
    }

    // 854 obf: bootstrap.cbj._xuu
    method_982(this: class_82): number {
        return Date.now() - this.field_1006;
    }

    // 854 obf: bootstrap.cbj._dqn
    method_983(
        this: class_82,
        arg0: {
            // 854 obf: bootstrap._jl
            method_302: () => void;
        }
    ): void {
        if (this.field_1007 === undefined) {
            this.field_1007 = new Array<{ method_302: () => void }>(1);
            this.field_1007[0] = arg0;
        } else {
            this.field_1007.push(arg0);
        }
    }

    // 854 obf: bootstrap.cbj._dqo
    method_984(this: class_82): void {
        if (this.field_1007 !== undefined) {
            for (let var1 = 0; var1 < this.field_1007.length; var1++) {
                this.field_1007[var1].method_302();
            }
            this.field_1007 = undefined;
        }
    }

    // 854 obf: bootstrap.cbj.tidyup
    tidyup(this: class_82): void {
        setTimeout(this.timeout.bind(this), field_4848);
    }

    // 854 obf: bootstrap.cbj.timeout
    timeout(this: class_82): void {
        this.status = AssetJobStatus.field_1003;
        this.method_984();
    }

    // 854 obf: bootstrap.cbj.cancel
    cancel(this: class_82): void {
        this.status = AssetJobStatus.field_1004;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_82.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
