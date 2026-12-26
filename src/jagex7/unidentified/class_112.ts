// 831 obf: bootstrap.pn
export interface class_112 {
    // 831 obf: bootstrap.pn._elx
    method_1969(): number;

    // 831 obf: bootstrap.pn._ely
    method_2679(): number;

    // 831 obf: bootstrap.pn._ema
    method_2680(arg0: {
        // 831 obf: bootstrap._dsl
        method_2677: () => void;
    }): void;

    // 831 obf: bootstrap.pn._emc
    method_2681(
        arg0: {
            // 831 obf: bootstrap._dso
            method_2678: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 831 obf: bootstrap.pn._pz
    service(): never;

    // 831 obf: bootstrap.pn._eme
    method_2682(): never;
    // 831 obf: bootstrap.pn._elr
    threadIndex: unknown;
    // 831 obf: bootstrap.pn._elt
    field_3153: number;
    // 831 obf: bootstrap.pn._elv
    field_3154: number;
}

// 831 obf: bootstrap.pn

// 831 obf: bootstrap.pn.<init>
// 831 obf: bootstrap.pn
export const class_112 = function class_112Initializer(this: class_112, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_3153 = 0;
    this.field_3154 = arg1;
} as {
    // 831 obf: bootstrap.pn.<init>
    new (arg0: unknown, arg1: number): class_112;

    // 831 obf: bootstrap.pn.<init>
    (this: class_112, arg0: unknown, arg1: number): void;
    // 831 obf: bootstrap.pn.prototype
    prototype: Pick<class_112, 'method_1969' | 'method_2679' | 'method_2680' | 'method_2681' | 'service' | 'method_2682'>;
};
// 831 obf: bootstrap.pn
class class_112Methods {
    // 831 obf: bootstrap.pn._elx
    method_1969(this: class_112): number {
        return this.field_3153;
    }

    // 831 obf: bootstrap.pn._ely
    method_2679(this: class_112): number {
        return this.field_3154;
    }

    // 831 obf: bootstrap.pn._ema
    method_2680(
        this: class_112,
        arg0: {
            // 831 obf: bootstrap._dsl
            method_2677: () => void;
        }
    ): void {
        this.field_3153++;
        arg0.method_2677();
    }

    // 831 obf: bootstrap.pn._emc
    method_2681(
        this: class_112,
        arg0: {
            // 831 obf: bootstrap._dso
            method_2678: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_3153--;
        arg0.method_2678(arg1, arg2);
    }

    // 831 obf: bootstrap.pn._pz
    service(): never {
        throw new Error('127 ');
    }

    // 831 obf: bootstrap.pn._eme
    method_2682(): never {
        throw new Error('128 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_112.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
