// 855 obf: bootstrap.jz
export type class_88 = class_88Impl;
// 855 obf: bootstrap.jz
class class_88Impl {
    // 855 obf: bootstrap.jz.<init>
    constructor() {}

    // 855 obf: bootstrap.jz._fvg
    method_1809(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.jz
export const class_88 = function class_88() {
    return new class_88Impl();
};
