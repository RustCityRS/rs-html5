import { Packet } from '../bytepacking/Packet';

// 854 obf: h.qv
export class class_104 {
    // 854 obf: h.qv._os
    readonly field_9832: unknown;
    // 854 obf: h.qv._by
    readonly field_9833: unknown;
    // 854 obf: h.qv._ow
    readonly field_9834: unknown;
    // 854 obf: h.qv._ou
    readonly field_9835: number;
    // 854 obf: h.qv._oy
    readonly method_7407: unknown;
    // 854 obf: h.qv._oz
    readonly field_9836: unknown;
    // 854 obf: h.qv.priority
    readonly priority: number;
    // 854 obf: h.qv._efe
    private field_9837: Packet | null;

    // 854 obf: h.qv.<init>
    constructor(arg0: {
        // 854 obf: h._os
        field_9832: unknown;
        // 854 obf: h._by
        field_9833: unknown;
        // 854 obf: h._ow
        field_9834: unknown;
        // 854 obf: h._ou
        field_9835: number;
        // 854 obf: h._oy
        method_7407: unknown;
        // 854 obf: h._oz
        field_9836: unknown;
        // 854 obf: h.priority
        priority: number;
    });
    // 854 obf: h.qv.<init>
    constructor(arg0?: {
        // 854 obf: h._os
        field_9832: unknown;
        // 854 obf: h._by
        field_9833: unknown;
        // 854 obf: h._ow
        field_9834: unknown;
        // 854 obf: h._ou
        field_9835: number;
        // 854 obf: h._oy
        method_7407: unknown;
        // 854 obf: h._oz
        field_9836: unknown;
        // 854 obf: h.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9832 === undefined || arg0.field_9833 === undefined || arg0.field_9834 === undefined || arg0.field_9835 === undefined || arg0.method_7407 === undefined) {
            throw new Error('1129 ');
        }
        this.field_9832 = arg0.field_9832;
        this.field_9833 = arg0.field_9833;
        this.field_9834 = arg0.field_9834;
        this.field_9835 = arg0.field_9835;
        this.method_7407 = arg0.method_7407;
        this.field_9836 = arg0.field_9836;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9837 = null;
    }

    // 854 obf: h.qv._ejw
    method_7408(): unknown {
        return this.field_9832;
    }

    // 854 obf: h.qv._ejy
    method_7409(): unknown {
        return this.field_9833;
    }

    // 854 obf: h.qv._ejz
    method_7410(): unknown {
        return this.field_9834;
    }

    // 854 obf: h.qv._ekb
    method_7411(): number {
        return this.field_9835;
    }

    // 854 obf: h.qv._dpn
    method_7412(): number {
        return this.priority;
    }

    // 854 obf: h.qv._ekd
    method_7413(): Packet | null {
        return this.field_9837;
    }

    // 854 obf: h.qv._eke
    method_7414(arg0: number): void {
        this.field_9837 = new Packet(arg0);
    }

    // 854 obf: h.qv._ekg
    method_7415(): void {
        this.field_9837 = null;
    }

    // 854 obf: h.qv._ekh
    method_7416(): void {
        (this.method_7407 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9832,
            this.field_9833,
            this.field_9837,
            this.field_9834,
            this.field_9836
        );
    }

    // 854 obf: h.qv._ekj
    method_7417(): number {
        if (this.field_9837 === null) {
            return 0;
        } else {
            return (this.field_9837.getPos() * 100) / (this.field_9837.getSize() - this.field_9835);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
