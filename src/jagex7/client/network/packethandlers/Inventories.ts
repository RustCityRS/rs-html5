import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { class_161 } from '../../../unidentified/class_161';
import type { Packet } from '../../../bytepacking/Packet';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.vs.a
let field_6113: {
    // 780 obf: bootstrap._cko
    field_2980: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 780 obf: bootstrap._cku
    field_3094: { method_2732: (arg0: unknown) => void };
    // 780 obf: bootstrap._cmh
    field_3138: typeof class_161;
};

// 780 obf: bootstrap.vs.b
// 780 obf: bootstrap.vs
export class Inventories {
    private constructor() {}

    // 780 obf: bootstrap.vs._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cko
        field_2980: typeof InventoryManager;
        // 780 obf: bootstrap._cku
        field_3094: { method_2732: (arg0: unknown) => void };
        // 780 obf: bootstrap._cmh
        field_3138: typeof class_161;
    }): void {
        field_6113 = arg0;
    }
}

// 780 obf: bootstrap.blh._fdq._beb
class_50.field_1541.method_1526 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6113.field_2980.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6113.field_2980.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_306();
        const var6 = arg0.method_69();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_3445: (arg0: unknown, arg1: number, arg2: number) => void }).method_3445(var5, var6 - 1, var7);
    }
    field_6113.field_3094.method_2732(var1);
};

// 780 obf: bootstrap.blh._fds._beb
class_50.field_1542.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6113.field_2980.createInventory(var1, var3);
    const var5 = arg0.method_69();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.method_69();
        let var8 = arg0.method_332();
        if (var8 === 255) {
            var8 = arg0.method_359();
        }
        var4.method_3445(var6, var7 - 1, var8);
    }
    field_6113.field_3094.method_2732(var1);
};

// 780 obf: bootstrap.blh._ffj._beb
class_50.field_1571.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6113.field_2980.closeInventory(var1, var3);
    field_6113.field_3094.method_2732(var1);
};

// 780 obf: bootstrap.blh._fgo._beb
class_50.field_1591.method_1526 = (arg0, arg1): void => {
    field_6113.field_3138.method_1124(arg0);
};
