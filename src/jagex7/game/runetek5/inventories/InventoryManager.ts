import { Inventory } from './Inventory';

// 780 obf: bootstrap.bvt.d
// 780 obf: bootstrap.bvt
export class InventoryManager {
    // 780 obf: bootstrap.bvt.c
    static #field_6295: unknown;

    // 780 obf: bootstrap.bvt.a
    static #field_6296: Record<number, undefined> = {};

    private constructor() {}

    // 780 obf: bootstrap.bvt.f
    // 780 obf: bootstrap.bvt._bi
    static method_7(arg0: unknown): void {
        InventoryManager.#field_6295 = arg0;
    }

    // 780 obf: bootstrap.bvt.b
    // 780 obf: bootstrap.bvt._bkr
    static method_179(): void {
        InventoryManager.#field_6296 = {};
    }

    // 780 obf: bootstrap.bvt.h
    // 780 obf: bootstrap.bvt._poi
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_6296[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1427: unknown; field_3794: number }) => Inventory) & typeof Inventory
        )({
            field_1427: InventoryManager.#field_6295,
            field_3794: arg0
        }));
    }

    // 780 obf: bootstrap.bvt.g
    // 780 obf: bootstrap.bvt._pok
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_6296[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 780 obf: bootstrap.bvt.e
    // 780 obf: bootstrap.bvt._pol
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_6296[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
