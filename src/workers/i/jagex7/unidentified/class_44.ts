import { Packet } from '../bytepacking/Packet';

// 855 obf: i.bsz
export class class_44 {
    // 855 obf: i.bsz._or
    readonly field_9788: unknown;
    // 855 obf: i.bsz._cb
    readonly field_9789: unknown;
    // 855 obf: i.bsz._ot
    readonly field_9790: unknown;
    // 855 obf: i.bsz._os
    readonly field_9846: number;
    // 855 obf: i.bsz._ov
    readonly method_7408: unknown;
    // 855 obf: i.bsz._ow
    readonly field_9791: unknown;
    // 855 obf: i.bsz.priority
    readonly priority: number;
    // 855 obf: i.bsz._eem
    private field_9847: Packet | null;

    // 855 obf: i.bsz.<init>
    constructor(arg0: {
        // 855 obf: i._or
        field_9788: unknown;
        // 855 obf: i._cb
        field_9789: unknown;
        // 855 obf: i._ot
        field_9790: unknown;
        // 855 obf: i._os
        field_9846: number;
        // 855 obf: i._ov
        method_7408: unknown;
        // 855 obf: i._ow
        field_9791: unknown;
        // 855 obf: i.priority
        priority: number;
    });
    // 855 obf: i.bsz.<init>
    constructor(arg0?: {
        // 855 obf: i._or
        field_9788: unknown;
        // 855 obf: i._cb
        field_9789: unknown;
        // 855 obf: i._ot
        field_9790: unknown;
        // 855 obf: i._os
        field_9846: number;
        // 855 obf: i._ov
        method_7408: unknown;
        // 855 obf: i._ow
        field_9791: unknown;
        // 855 obf: i.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9788 === undefined || arg0.field_9789 === undefined || arg0.field_9790 === undefined || arg0.field_9846 === undefined || arg0.method_7408 === undefined) {
            throw new Error('920 ');
        }
        this.field_9788 = arg0.field_9788;
        this.field_9789 = arg0.field_9789;
        this.field_9790 = arg0.field_9790;
        this.field_9846 = arg0.field_9846;
        this.method_7408 = arg0.method_7408;
        this.field_9791 = arg0.field_9791;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9847 = null;
    }

    // 855 obf: i.bsz._eiv
    method_7427(): unknown {
        return this.field_9788;
    }

    // 855 obf: i.bsz._eiw
    method_7428(): unknown {
        return this.field_9789;
    }

    // 855 obf: i.bsz._eiy
    method_7429(): unknown {
        return this.field_9790;
    }

    // 855 obf: i.bsz._eiz
    method_7430(): number {
        return this.field_9846;
    }

    // 855 obf: i.bsz._dos
    method_7431(): number {
        return this.priority;
    }

    // 855 obf: i.bsz._eja
    method_7432(): Packet | null {
        return this.field_9847;
    }

    // 855 obf: i.bsz._ejc
    method_7433(arg0: number): void {
        this.field_9847 = new Packet(arg0);
    }

    // 855 obf: i.bsz._ejd
    method_7434(): void {
        this.field_9847 = null;
    }

    // 855 obf: i.bsz._eje
    method_7435(): void {
        (this.method_7408 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9788,
            this.field_9789,
            this.field_9847,
            this.field_9790,
            this.field_9791
        );
    }

    // 855 obf: i.bsz._ejf
    method_7436(): number {
        if (this.field_9847 === null) {
            return 0;
        } else {
            return (this.field_9847.getPos() * 100) / (this.field_9847.getSize() - this.field_9846);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
