// 858 obf: bootstrap.beq
export interface AssetWorkerBase {
    // 858 obf: bootstrap.beq._eiv
    method_2616(): number;

    // 858 obf: bootstrap.beq._eix
    method_2617(): number;

    // 858 obf: bootstrap.beq._eiy
    method_2618(arg0: {
        // 858 obf: bootstrap._dqi
        method_1163: () => void;
    }): void;

    // 858 obf: bootstrap.beq._eiz
    method_2619(
        arg0: {
            // 858 obf: bootstrap._dqm
            method_1164: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 858 obf: bootstrap.beq._pk
    service(): never;

    // 858 obf: bootstrap.beq._eja
    method_2620(): never;
    // 858 obf: bootstrap.beq._eis
    threadIndex: unknown;
    // 858 obf: bootstrap.beq._eit
    field_2152: number;
    // 858 obf: bootstrap.beq._eiu
    field_2153: number;
}

// 858 obf: bootstrap.beq

// 858 obf: bootstrap.beq.<init>
// 858 obf: bootstrap.beq
export const AssetWorkerBase = function AssetWorkerBaseInitializer(this: AssetWorkerBase, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_2152 = 0;
    this.field_2153 = arg1;
} as {
    // 858 obf: bootstrap.beq.<init>
    new (arg0: unknown, arg1: number): AssetWorkerBase;

    // 858 obf: bootstrap.beq.<init>
    (this: AssetWorkerBase, arg0: unknown, arg1: number): void;
    // 858 obf: bootstrap.beq.prototype
    prototype: Pick<AssetWorkerBase, 'method_2616' | 'method_2617' | 'method_2618' | 'method_2619' | 'service' | 'method_2620'>;
};
// 858 obf: bootstrap.beq
class AssetWorkerBaseMethods {
    // 858 obf: bootstrap.beq._eiv
    method_2616(this: AssetWorkerBase): number {
        return this.field_2152;
    }

    // 858 obf: bootstrap.beq._eix
    method_2617(this: AssetWorkerBase): number {
        return this.field_2153;
    }

    // 858 obf: bootstrap.beq._eiy
    method_2618(
        this: AssetWorkerBase,
        arg0: {
            // 858 obf: bootstrap._dqi
            method_1163: () => void;
        }
    ): void {
        this.field_2152++;
        arg0.method_1163();
    }

    // 858 obf: bootstrap.beq._eiz
    method_2619(
        this: AssetWorkerBase,
        arg0: {
            // 858 obf: bootstrap._dqm
            method_1164: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_2152--;
        arg0.method_1164(arg1, arg2);
    }

    // 858 obf: bootstrap.beq._pk
    service(): never {
        throw new Error('991 ');
    }

    // 858 obf: bootstrap.beq._eja
    method_2620(): never {
        throw new Error('992 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetWorkerBase.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
