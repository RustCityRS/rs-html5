// 822 obf: bootstrap.bbv
export type class_3 = class_3Impl;
// 822 obf: bootstrap.bbv
class class_3Impl {
    // 822 obf: bootstrap.bbv.<init>
    constructor() {}

    // 822 obf: bootstrap.bbv._fxb
    method_1628(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bbv
export const class_3 = function class_3() {
    return new class_3Impl();
};
