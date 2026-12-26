// 858 obf: bootstrap.ij
export type EntityBase = EntityBaseImpl;
// 858 obf: bootstrap.ij
class EntityBaseImpl {
    // 858 obf: bootstrap.ij.<init>
    constructor() {}

    // 858 obf: bootstrap.ij._fus
    method_920(): boolean {
        return false;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.ij
export const EntityBase = function EntityBase() {
    return new EntityBaseImpl();
};
