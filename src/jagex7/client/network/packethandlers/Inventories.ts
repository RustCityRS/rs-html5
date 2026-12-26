import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { class_101 } from '../../../unidentified/class_101';
import type { Packet } from '../../../bytepacking/Packet';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.bct.a
let field_6631: {
    // 783 obf: bootstrap._ckb
    field_3046: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3578: (arg0: unknown) => void };
    // 783 obf: bootstrap._clr
    field_3743: typeof class_101;
};

// 783 obf: bootstrap.bct.b
// 783 obf: bootstrap.bct
export class Inventories_ {
    private constructor() {}

    // 783 obf: bootstrap.bct._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckb
        field_3046: typeof InventoryManager;
        // 783 obf: bootstrap._ckj
        field_1694: { method_3578: (arg0: unknown) => void };
        // 783 obf: bootstrap._clr
        field_3743: typeof class_101;
    }): void {
        field_6631 = arg0;
    }
}

// 783 obf: bootstrap.gn._fdx._bdr
class_110.field_2073.method_1925 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6631.field_3046.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6631.field_3046.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_473();
        const var6 = arg0.method_171();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_3853: (arg0: unknown, arg1: number, arg2: number) => void }).method_3853(var5, var6 - 1, var7);
    }
    field_6631.field_1694.method_3578(var1);
};

// 783 obf: bootstrap.gn._fdy._bdr
class_110.field_2074.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6631.field_3046.createInventory(var1, var3);
    const var5 = arg0.method_171();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.method_507();
        let var8 = arg0.method_498();
        if (var8 === 255) {
            var8 = arg0.method_526();
        }
        var4.method_3853(var6, var7 - 1, var8);
    }
    field_6631.field_1694.method_3578(var1);
};

// 783 obf: bootstrap.gn._ffn._bdr
class_110.field_2103.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6631.field_3046.closeInventory(var1, var3);
    field_6631.field_1694.method_3578(var1);
};

// 783 obf: bootstrap.gn._fgv._bdr
class_110.field_2124.method_1925 = (arg0, arg1): void => {
    field_6631.field_3743.method_740(arg0);
};
