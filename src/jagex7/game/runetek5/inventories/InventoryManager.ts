import { Inventory } from './Inventory';

// 831 obf: bootstrap.bdy.c
// 831 obf: bootstrap.bdy
export class InventoryManager {
    // 831 obf: bootstrap.bdy.e
    static #field_7126: unknown;

    // 831 obf: bootstrap.bdy.b
    static #field_7127: Record<number, undefined> = {};

    private constructor() {}

    // 831 obf: bootstrap.bdy.h
    // 831 obf: bootstrap.bdy._bg
    static method_21(arg0: unknown): void {
        InventoryManager.#field_7126 = arg0;
    }

    // 831 obf: bootstrap.bdy.i
    // 831 obf: bootstrap.bdy._bfn
    static method_154(): void {
        InventoryManager.#field_7127 = {};
    }

    // 831 obf: bootstrap.bdy.g
    // 831 obf: bootstrap.bdy._qmx
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_7127[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1946: unknown; field_4130: number }) => Inventory) & typeof Inventory
        )({
            field_1946: InventoryManager.#field_7126,
            field_4130: arg0
        }));
    }

    // 831 obf: bootstrap.bdy.d
    // 831 obf: bootstrap.bdy._qmz
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_7127[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 831 obf: bootstrap.bdy.a
    // 831 obf: bootstrap.bdy._qna
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_7127[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
