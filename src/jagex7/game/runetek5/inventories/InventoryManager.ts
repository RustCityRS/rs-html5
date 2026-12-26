import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { Inventory } from './Inventory';

// 858 obf: bootstrap.th.g
// 858 obf: bootstrap.th
export class InventoryManager {
    // 858 obf: bootstrap.th.e
    static #field_4215: typeof ConfigProvider;

    // 858 obf: bootstrap.th.c
    static #field_4216: Record<number, undefined> = {};

    private constructor() {}

    // 858 obf: bootstrap.th.i
    // 858 obf: bootstrap.th._bf
    static method_7(arg0: typeof ConfigProvider): void {
        InventoryManager.#field_4215 = arg0;
    }

    // 858 obf: bootstrap.th.h
    // 858 obf: bootstrap.th._bff
    static reset(): void {
        InventoryManager.#field_4216 = {};
    }

    // 858 obf: bootstrap.th.d
    // 858 obf: bootstrap.th._qnj
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_4216[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = new Inventory({
            configProvider: InventoryManager.#field_4215,
            field_1800: arg0
        }));
    }

    // 858 obf: bootstrap.th.b
    // 858 obf: bootstrap.th._qnl
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_4216[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 858 obf: bootstrap.th.a
    // 858 obf: bootstrap.th._qnm
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_4216[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
