// 831 obf: bootstrap.bae
export type class_1 = class_1Impl;
// 831 obf: bootstrap.bae
class class_1Impl {
    // 831 obf: bootstrap.bae.<init>
    constructor() {}

    // 831 obf: bootstrap.bae._fxx
    method_1635(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bae
export const class_1 = function class_1() {
    return new class_1Impl();
};
