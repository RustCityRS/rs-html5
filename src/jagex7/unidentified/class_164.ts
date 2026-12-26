// 780 obf: bootstrap.xh
export interface class_164 {
    // 780 obf: bootstrap.xh._egx
    method_1779(): number;

    // 780 obf: bootstrap.xh._egy
    method_2906(): number;

    // 780 obf: bootstrap.xh._egz
    method_2907(arg0: {
        // 780 obf: bootstrap._dqo
        method_1871: () => void;
    }): void;

    // 780 obf: bootstrap.xh._ehb
    method_2908(
        arg0: {
            // 780 obf: bootstrap._dqq
            method_1872: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 780 obf: bootstrap.xh._oy
    method_452(): never;

    // 780 obf: bootstrap.xh._ehc
    method_1913(): never;
    // 780 obf: bootstrap.xh._egr
    threadIndex: unknown;
    // 780 obf: bootstrap.xh._egt
    field_3265: number;
    // 780 obf: bootstrap.xh._egv
    field_3266: number;
}

// 780 obf: bootstrap.xh

// 780 obf: bootstrap.xh.<init>
// 780 obf: bootstrap.xh
export const class_164 = function class_164Initializer(this: class_164, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_3265 = 0;
    this.field_3266 = arg1;
} as {
    // 780 obf: bootstrap.xh.<init>
    new (arg0: unknown, arg1: number): class_164;

    // 780 obf: bootstrap.xh.<init>
    (this: class_164, arg0: unknown, arg1: number): void;
    // 780 obf: bootstrap.xh.prototype
    prototype: Pick<class_164, 'method_1779' | 'method_2906' | 'method_2907' | 'method_2908' | 'method_452' | 'method_1913'>;
};
// 780 obf: bootstrap.xh
class class_164Methods {
    // 780 obf: bootstrap.xh._egx
    method_1779(this: class_164): number {
        return this.field_3265;
    }

    // 780 obf: bootstrap.xh._egy
    method_2906(this: class_164): number {
        return this.field_3266;
    }

    // 780 obf: bootstrap.xh._egz
    method_2907(
        this: class_164,
        arg0: {
            // 780 obf: bootstrap._dqo
            method_1871: () => void;
        }
    ): void {
        this.field_3265++;
        arg0.method_1871();
    }

    // 780 obf: bootstrap.xh._ehb
    method_2908(
        this: class_164,
        arg0: {
            // 780 obf: bootstrap._dqq
            method_1872: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_3265--;
        arg0.method_1872(arg1, arg2);
    }

    // 780 obf: bootstrap.xh._oy
    method_452(): never {
        throw new Error('746 ');
    }

    // 780 obf: bootstrap.xh._ehc
    method_1913(): never {
        throw new Error('747 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_164.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
