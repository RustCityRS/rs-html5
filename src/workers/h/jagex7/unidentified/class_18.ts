import { Packet } from '../bytepacking/Packet';

// 831 obf: h.bgi
export class class_18 {
    // 831 obf: h.bgi._ou
    readonly field_9850: unknown;
    // 831 obf: h.bgi._bz
    readonly field_9851: unknown;
    // 831 obf: h.bgi._ox
    readonly field_9852: unknown;
    // 831 obf: h.bgi._ov
    readonly field_9908: number;
    // 831 obf: h.bgi._oz
    readonly method_7386: unknown;
    // 831 obf: h.bgi._pg
    readonly field_9853: unknown;
    // 831 obf: h.bgi.priority
    readonly priority: number;
    // 831 obf: h.bgi._eib
    private field_9909: Packet | null;

    // 831 obf: h.bgi.<init>
    constructor(arg0: {
        // 831 obf: h._ou
        field_9850: unknown;
        // 831 obf: h._bz
        field_9851: unknown;
        // 831 obf: h._ox
        field_9852: unknown;
        // 831 obf: h._ov
        field_9908: number;
        // 831 obf: h._oz
        method_7386: unknown;
        // 831 obf: h._pg
        field_9853: unknown;
        // 831 obf: h.priority
        priority: number;
    });
    // 831 obf: h.bgi.<init>
    constructor(arg0?: {
        // 831 obf: h._ou
        field_9850: unknown;
        // 831 obf: h._bz
        field_9851: unknown;
        // 831 obf: h._ox
        field_9852: unknown;
        // 831 obf: h._ov
        field_9908: number;
        // 831 obf: h._oz
        method_7386: unknown;
        // 831 obf: h._pg
        field_9853: unknown;
        // 831 obf: h.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9850 === undefined || arg0.field_9851 === undefined || arg0.field_9852 === undefined || arg0.field_9908 === undefined || arg0.method_7386 === undefined) {
            throw new Error('129 ');
        }
        this.field_9850 = arg0.field_9850;
        this.field_9851 = arg0.field_9851;
        this.field_9852 = arg0.field_9852;
        this.field_9908 = arg0.field_9908;
        this.method_7386 = arg0.method_7386;
        this.field_9853 = arg0.field_9853;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9909 = null;
    }

    // 831 obf: h.bgi._emo
    method_7403(): unknown {
        return this.field_9850;
    }

    // 831 obf: h.bgi._emp
    method_7404(): unknown {
        return this.field_9851;
    }

    // 831 obf: h.bgi._emr
    method_7405(): unknown {
        return this.field_9852;
    }

    // 831 obf: h.bgi._ems
    method_7406(): number {
        return this.field_9908;
    }

    // 831 obf: h.bgi._drr
    method_7407(): number {
        return this.priority;
    }

    // 831 obf: h.bgi._emu
    method_7408(): Packet | null {
        return this.field_9909;
    }

    // 831 obf: h.bgi._emv
    method_7409(arg0: number): void {
        this.field_9909 = Packet(arg0);
    }

    // 831 obf: h.bgi._emw
    method_7410(): void {
        this.field_9909 = null;
    }

    // 831 obf: h.bgi._emx
    method_7411(): void {
        (this.method_7386 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9850,
            this.field_9851,
            this.field_9909,
            this.field_9852,
            this.field_9853
        );
    }

    // 831 obf: h.bgi._emz
    method_7412(): number {
        if (this.field_9909 === null) {
            return 0;
        } else {
            return (this.field_9909.getPos() * 100) / (this.field_9909.getSize() - this.field_9908);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
