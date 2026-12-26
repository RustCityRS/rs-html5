import { Inventory } from './Inventory';

// 822 obf: bootstrap.boy.h
// 822 obf: bootstrap.boy
export class InventoryManager {
    // 822 obf: bootstrap.boy.c
    static #field_6857: unknown;

    // 822 obf: bootstrap.boy.b
    static #field_6858: Record<number, undefined> = {};

    private constructor() {}

    // 822 obf: bootstrap.boy.i
    // 822 obf: bootstrap.boy._bg
    static method_1(arg0: unknown): void {
        InventoryManager.#field_6857 = arg0;
    }

    // 822 obf: bootstrap.boy.g
    // 822 obf: bootstrap.boy._bkr
    static method_33(): void {
        InventoryManager.#field_6858 = {};
    }

    // 822 obf: bootstrap.boy.e
    // 822 obf: bootstrap.boy._qfo
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_6858[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_1488: unknown; field_3828: number }) => Inventory) & typeof Inventory
        )({
            field_1488: InventoryManager.#field_6857,
            field_3828: arg0
        }));
    }

    // 822 obf: bootstrap.boy.d
    // 822 obf: bootstrap.boy._qfp
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_6858[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 822 obf: bootstrap.boy.a
    // 822 obf: bootstrap.boy._qfr
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_6858[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
