// 854 obf: bootstrap.bhy
export type class_24 = class_24Impl;
// 854 obf: bootstrap.bhy
class class_24Impl {
    // 854 obf: bootstrap.bhy.<init>
    constructor() {}

    // 854 obf: bootstrap.bhy._fve
    method_989(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bhy
export const class_24 = function class_24() {
    return new class_24Impl();
};
