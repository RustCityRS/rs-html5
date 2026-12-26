import { Inventory } from './Inventory';

// 789 obf: bootstrap.ph.f
// 789 obf: bootstrap.ph
export class InventoryManager {
    // 789 obf: bootstrap.ph.a
    static #field_5868: unknown;

    // 789 obf: bootstrap.ph.b
    static #field_5869: Record<number, undefined> = {};

    private constructor() {}

    // 789 obf: bootstrap.ph.h
    // 789 obf: bootstrap.ph._bi
    static method_27(arg0: unknown): void {
        InventoryManager.#field_5868 = arg0;
    }

    // 789 obf: bootstrap.ph.d
    // 789 obf: bootstrap.ph._bkh
    static method_444(): void {
        InventoryManager.#field_5869 = {};
    }

    // 789 obf: bootstrap.ph.g
    // 789 obf: bootstrap.ph._pwq
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_5869[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1523: unknown; field_3257: number }) => Inventory) & typeof Inventory
        )({
            field_1523: InventoryManager.#field_5868,
            field_3257: arg0
        }));
    }

    // 789 obf: bootstrap.ph.e
    // 789 obf: bootstrap.ph._pwr
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_5869[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 789 obf: bootstrap.ph.c
    // 789 obf: bootstrap.ph._pwt
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_5869[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
