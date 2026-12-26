// 822 obf: bootstrap.oj
export interface class_127 {
    // 822 obf: bootstrap.oj._eln
    method_2478(): number;

    // 822 obf: bootstrap.oj._elo
    method_2479(): number;

    // 822 obf: bootstrap.oj._elp
    method_2480(arg0: {
        // 822 obf: bootstrap._dsl
        method_2053: () => void;
    }): void;

    // 822 obf: bootstrap.oj._elq
    method_2481(
        arg0: {
            // 822 obf: bootstrap._dsp
            method_2054: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 822 obf: bootstrap.oj._pj
    service(): never;

    // 822 obf: bootstrap.oj._els
    method_2482(): never;
    // 822 obf: bootstrap.oj._elk
    threadIndex: unknown;
    // 822 obf: bootstrap.oj._ell
    field_2979: number;
    // 822 obf: bootstrap.oj._elm
    field_2980: number;
}

// 822 obf: bootstrap.oj

// 822 obf: bootstrap.oj.<init>
// 822 obf: bootstrap.oj
export const class_127 = function class_127Initializer(this: class_127, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_2979 = 0;
    this.field_2980 = arg1;
} as {
    // 822 obf: bootstrap.oj.<init>
    new (arg0: unknown, arg1: number): class_127;

    // 822 obf: bootstrap.oj.<init>
    (this: class_127, arg0: unknown, arg1: number): void;
    // 822 obf: bootstrap.oj.prototype
    prototype: Pick<class_127, 'method_2478' | 'method_2479' | 'method_2480' | 'method_2481' | 'service' | 'method_2482'>;
};
// 822 obf: bootstrap.oj
class class_127Methods {
    // 822 obf: bootstrap.oj._eln
    method_2478(this: class_127): number {
        return this.field_2979;
    }

    // 822 obf: bootstrap.oj._elo
    method_2479(this: class_127): number {
        return this.field_2980;
    }

    // 822 obf: bootstrap.oj._elp
    method_2480(
        this: class_127,
        arg0: {
            // 822 obf: bootstrap._dsl
            method_2053: () => void;
        }
    ): void {
        this.field_2979++;
        arg0.method_2053();
    }

    // 822 obf: bootstrap.oj._elq
    method_2481(
        this: class_127,
        arg0: {
            // 822 obf: bootstrap._dsp
            method_2054: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_2979--;
        arg0.method_2054(arg1, arg2);
    }

    // 822 obf: bootstrap.oj._pj
    service(): never {
        throw new Error('864 ');
    }

    // 822 obf: bootstrap.oj._els
    method_2482(): never {
        throw new Error('865 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_127.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
