import { Inventory } from './Inventory';

// 855 obf: bootstrap.bhg.e
// 855 obf: bootstrap.bhg
export class InventoryManager {
    // 855 obf: bootstrap.bhg.g
    static #field_6762: unknown;

    // 855 obf: bootstrap.bhg.a
    static #field_6763: Record<number, undefined> = {};

    private constructor() {}

    // 855 obf: bootstrap.bhg.h
    // 855 obf: bootstrap.bhg._bg
    static method_1(arg0: unknown): void {
        InventoryManager.#field_6762 = arg0;
    }

    // 855 obf: bootstrap.bhg.i
    // 855 obf: bootstrap.bhg._bel
    static method_380(): void {
        InventoryManager.#field_6763 = {};
    }

    // 855 obf: bootstrap.bhg.d
    // 855 obf: bootstrap.bhg._qoi
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_6763[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1634: unknown; field_3943: number }) => Inventory) & typeof Inventory
        )({
            field_1634: InventoryManager.#field_6762,
            field_3943: arg0
        }));
    }

    // 855 obf: bootstrap.bhg.c
    // 855 obf: bootstrap.bhg._qoj
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_6763[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 855 obf: bootstrap.bhg.b
    // 855 obf: bootstrap.bhg._qok
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_6763[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
