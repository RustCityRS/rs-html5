// 783 obf: bootstrap.bvc
export interface class_75 {
    // 783 obf: bootstrap.bvc.getWorldPosition
    getWorldPosition(): never;

    // 783 obf: bootstrap.bvc._gcf
    method_1033(): unknown;

    // 783 obf: bootstrap.bvc._erc
    method_229(): unknown;

    // 783 obf: bootstrap.bvc._hfn
    method_230(arg0: unknown): void;
    // 783 obf: bootstrap.bvc._gcb
    field_2291: unknown;
    // 783 obf: bootstrap.bvc._hbz
    field_191: unknown;
}

// 783 obf: bootstrap.bvc

// 783 obf: bootstrap.bvc.<init>
// 783 obf: bootstrap.bvc
export const class_75 = function class_75Initializer(this: class_75, arg0: unknown, arg1: unknown): void {
    this.field_2291 = arg0;
    this.field_191 = arg1;
} as {
    // 783 obf: bootstrap.bvc.<init>
    new (arg0: unknown, arg1: unknown): class_75;

    // 783 obf: bootstrap.bvc.<init>
    (this: class_75, arg0: unknown, arg1: unknown): void;
    // 783 obf: bootstrap.bvc.prototype
    prototype: Pick<class_75, 'getWorldPosition' | 'method_1033' | 'method_229' | 'method_230'>;
};
// 783 obf: bootstrap.bvc
class class_75Methods {
    // 783 obf: bootstrap.bvc.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1789 ');
    }

    // 783 obf: bootstrap.bvc._gcf
    method_1033(this: class_75): unknown {
        return this.field_2291;
    }

    // 783 obf: bootstrap.bvc._erc
    method_229(this: class_75): unknown {
        return this.field_191;
    }

    // 783 obf: bootstrap.bvc._hfn
    method_230(this: class_75, arg0: unknown): void {
        this.field_191 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_75.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
