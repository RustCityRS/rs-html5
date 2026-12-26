// 780 obf: bootstrap.gh
export interface class_119 {
    // 780 obf: bootstrap.gh.getWorldPosition
    getWorldPosition(): never;

    // 780 obf: bootstrap.gh._gcj
    method_646(): unknown;

    // 780 obf: bootstrap.gh._eru
    method_647(): unknown;

    // 780 obf: bootstrap.gh._hfz
    method_1717(arg0: unknown): void;
    // 780 obf: bootstrap.gh._gcg
    field_918: unknown;
    // 780 obf: bootstrap.gh._hce
    field_2148: unknown;
}

// 780 obf: bootstrap.gh

// 780 obf: bootstrap.gh.<init>
// 780 obf: bootstrap.gh
export const class_119 = function class_119Initializer(this: class_119, arg0: unknown, arg1: unknown): void {
    this.field_918 = arg0;
    this.field_2148 = arg1;
} as {
    // 780 obf: bootstrap.gh.<init>
    new (arg0: unknown, arg1: unknown): class_119;

    // 780 obf: bootstrap.gh.<init>
    (this: class_119, arg0: unknown, arg1: unknown): void;
    // 780 obf: bootstrap.gh.prototype
    prototype: Pick<class_119, 'getWorldPosition' | 'method_646' | 'method_647' | 'method_1717'>;
};
// 780 obf: bootstrap.gh
class class_119Methods {
    // 780 obf: bootstrap.gh.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1504 ');
    }

    // 780 obf: bootstrap.gh._gcj
    method_646(this: class_119): unknown {
        return this.field_918;
    }

    // 780 obf: bootstrap.gh._eru
    method_647(this: class_119): unknown {
        return this.field_2148;
    }

    // 780 obf: bootstrap.gh._hfz
    method_1717(this: class_119, arg0: unknown): void {
        this.field_2148 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_119.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
