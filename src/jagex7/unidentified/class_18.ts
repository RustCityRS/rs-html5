// 855 obf: bootstrap.bge
export interface class_18 {
    // 855 obf: bootstrap.bge._eii
    method_2803(): number;

    // 855 obf: bootstrap.bge._eij
    method_2804(): number;

    // 855 obf: bootstrap.bge._eik
    method_2805(arg0: {
        // 855 obf: bootstrap._dpq
        method_1964: () => void;
    }): void;

    // 855 obf: bootstrap.bge._eil
    method_2806(
        arg0: {
            // 855 obf: bootstrap._dpt
            method_1965: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 855 obf: bootstrap.bge._pn
    service(): never;

    // 855 obf: bootstrap.bge._eim
    method_1953(): never;
    // 855 obf: bootstrap.bge._eic
    threadIndex: unknown;
    // 855 obf: bootstrap.bge._eie
    field_3049: number;
    // 855 obf: bootstrap.bge._eig
    field_3050: number;
}

// 855 obf: bootstrap.bge

// 855 obf: bootstrap.bge.<init>
// 855 obf: bootstrap.bge
export const class_18 = function class_18Initializer(this: class_18, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_3049 = 0;
    this.field_3050 = arg1;
} as {
    // 855 obf: bootstrap.bge.<init>
    new (arg0: unknown, arg1: number): class_18;

    // 855 obf: bootstrap.bge.<init>
    (this: class_18, arg0: unknown, arg1: number): void;
    // 855 obf: bootstrap.bge.prototype
    prototype: Pick<class_18, 'method_2803' | 'method_2804' | 'method_2805' | 'method_2806' | 'service' | 'method_1953'>;
};
// 855 obf: bootstrap.bge
class class_18Methods {
    // 855 obf: bootstrap.bge._eii
    method_2803(this: class_18): number {
        return this.field_3049;
    }

    // 855 obf: bootstrap.bge._eij
    method_2804(this: class_18): number {
        return this.field_3050;
    }

    // 855 obf: bootstrap.bge._eik
    method_2805(
        this: class_18,
        arg0: {
            // 855 obf: bootstrap._dpq
            method_1964: () => void;
        }
    ): void {
        this.field_3049++;
        arg0.method_1964();
    }

    // 855 obf: bootstrap.bge._eil
    method_2806(
        this: class_18,
        arg0: {
            // 855 obf: bootstrap._dpt
            method_1965: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_3049--;
        arg0.method_1965(arg1, arg2);
    }

    // 855 obf: bootstrap.bge._pn
    service(): never {
        throw new Error('918 ');
    }

    // 855 obf: bootstrap.bge._eim
    method_1953(): never {
        throw new Error('919 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_18.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
