import { Inventory } from './Inventory';

// 854 obf: bootstrap.bjl.g
// 854 obf: bootstrap.bjl
export class InventoryManager {
    // 854 obf: bootstrap.bjl.h
    static #field_5817: unknown;

    // 854 obf: bootstrap.bjl.b
    static #field_5818: Record<number, undefined> = {};

    private constructor() {}

    // 854 obf: bootstrap.bjl.i
    // 854 obf: bootstrap.bjl._bg
    static method_1(arg0: unknown): void {
        InventoryManager.#field_5817 = arg0;
    }

    // 854 obf: bootstrap.bjl.e
    // 854 obf: bootstrap.bjl._beq
    static method_64(): void {
        InventoryManager.#field_5818 = {};
    }

    // 854 obf: bootstrap.bjl.d
    // 854 obf: bootstrap.bjl._qok
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_5818[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1662: unknown; field_2686: number }) => Inventory) & typeof Inventory
        )({
            field_1662: InventoryManager.#field_5817,
            field_2686: arg0
        }));
    }

    // 854 obf: bootstrap.bjl.c
    // 854 obf: bootstrap.bjl._qom
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_5818[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 854 obf: bootstrap.bjl.a
    // 854 obf: bootstrap.bjl._qon
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_5818[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
