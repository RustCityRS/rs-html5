import { Inventory } from './Inventory';

// 783 obf: bootstrap.lu.d
// 783 obf: bootstrap.lu
export class InventoryManager {
    // 783 obf: bootstrap.lu.c
    static #field_6558: unknown;

    // 783 obf: bootstrap.lu.a
    static #field_6559: Record<number, undefined> = {};

    private constructor() {}

    // 783 obf: bootstrap.lu.g
    // 783 obf: bootstrap.lu._bg
    static method_1(arg0: unknown): void {
        InventoryManager.#field_6558 = arg0;
    }

    // 783 obf: bootstrap.lu.b
    // 783 obf: bootstrap.lu._bki
    static method_388(): void {
        InventoryManager.#field_6559 = {};
    }

    // 783 obf: bootstrap.lu.h
    // 783 obf: bootstrap.lu._poi
    static createInventory(arg0: number, arg1: unknown): Inventory {
        return ((InventoryManager.#field_6559[(arg0 << 1) | (arg1 ? 1 : 0)] as Inventory | undefined) = (
            Inventory as ((arg0: { field_2052: unknown; field_4060: number }) => Inventory) & typeof Inventory
        )({
            field_2052: InventoryManager.#field_6558,
            field_4060: arg0
        }));
    }

    // 783 obf: bootstrap.lu.f
    // 783 obf: bootstrap.lu._pok
    static getInventory(arg0: number, arg1: unknown): null | undefined {
        const var1 = InventoryManager.#field_6559[(arg0 << 1) | (arg1 ? 1 : 0)];
        return var1 ?? null;
    }

    // 783 obf: bootstrap.lu.e
    // 783 obf: bootstrap.lu._pol
    static closeInventory(arg0: number, arg1: unknown): void {
        InventoryManager.#field_6559[(arg0 << 1) | (arg1 ? 1 : 0)] = undefined;
    }
}
