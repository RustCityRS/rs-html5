// 783 obf: bootstrap.buo
export type class_74 = class_74Impl;
// 783 obf: bootstrap.buo
class class_74Impl {
    // 783 obf: bootstrap.buo.<init>
    constructor() {}

    // 783 obf: bootstrap.buo._frf
    method_1434(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.buo
export const class_74 = function class_74() {
    return new class_74Impl();
};
