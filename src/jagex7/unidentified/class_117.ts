// 783 obf: bootstrap.hq
export interface class_117 {
    // 783 obf: bootstrap.hq._egl
    method_2677(): number;

    // 783 obf: bootstrap.hq._egn
    method_2678(): number;

    // 783 obf: bootstrap.hq._egp
    method_2679(arg0: {
        // 783 obf: bootstrap._dpt
        method_2153: () => void;
    }): void;

    // 783 obf: bootstrap.hq._egq
    method_2680(
        arg0: {
            // 783 obf: bootstrap._dpv
            method_2154: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 783 obf: bootstrap.hq._pf
    method_46(): never;

    // 783 obf: bootstrap.hq._egs
    method_2681(): never;
    // 783 obf: bootstrap.hq._egf
    threadIndex: unknown;
    // 783 obf: bootstrap.hq._egh
    field_3077: number;
    // 783 obf: bootstrap.hq._egj
    field_3078: number;
}

// 783 obf: bootstrap.hq

// 783 obf: bootstrap.hq.<init>
// 783 obf: bootstrap.hq
export const class_117 = function class_117Initializer(this: class_117, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_3077 = 0;
    this.field_3078 = arg1;
} as {
    // 783 obf: bootstrap.hq.<init>
    new (arg0: unknown, arg1: number): class_117;

    // 783 obf: bootstrap.hq.<init>
    (this: class_117, arg0: unknown, arg1: number): void;
    // 783 obf: bootstrap.hq.prototype
    prototype: Pick<class_117, 'method_2677' | 'method_2678' | 'method_2679' | 'method_2680' | 'method_46' | 'method_2681'>;
};
// 783 obf: bootstrap.hq
class class_117Methods {
    // 783 obf: bootstrap.hq._egl
    method_2677(this: class_117): number {
        return this.field_3077;
    }

    // 783 obf: bootstrap.hq._egn
    method_2678(this: class_117): number {
        return this.field_3078;
    }

    // 783 obf: bootstrap.hq._egp
    method_2679(
        this: class_117,
        arg0: {
            // 783 obf: bootstrap._dpt
            method_2153: () => void;
        }
    ): void {
        this.field_3077++;
        arg0.method_2153();
    }

    // 783 obf: bootstrap.hq._egq
    method_2680(
        this: class_117,
        arg0: {
            // 783 obf: bootstrap._dpv
            method_2154: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_3077--;
        arg0.method_2154(arg1, arg2);
    }

    // 783 obf: bootstrap.hq._pf
    method_46(): never {
        throw new Error('1022 ');
    }

    // 783 obf: bootstrap.hq._egs
    method_2681(): never {
        throw new Error('1023 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_117.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
