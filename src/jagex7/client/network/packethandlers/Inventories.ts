import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { class_108 } from '../../../unidentified/class_108';
import type { class_13 } from '../../../unidentified/class_13';
import type { Packet } from '../../../bytepacking/Packet';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.bjz.a
let field_6583: {
    // 789 obf: bootstrap._ckv
    field_3253: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 789 obf: bootstrap._cmp
    field_2371: typeof class_108;
    // 789 obf: bootstrap._cmi
    field_3813: typeof class_13;
};

// 789 obf: bootstrap.bjz.b
// 789 obf: bootstrap.bjz
export class Inventories_ {
    private constructor() {}

    // 789 obf: bootstrap.bjz._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckv
        field_3253: typeof InventoryManager;
        // 789 obf: bootstrap._cmp
        field_2371: typeof class_108;
        // 789 obf: bootstrap._cmi
        field_3813: typeof class_13;
    }): void {
        field_6583 = arg0;
    }
}

// 789 obf: bootstrap.ia._ffq._bdk
class_139.field_2543.method_2309 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6583.field_3253.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6583.field_3253.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_296();
        const var6 = arg0.method_46();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_2840: (arg0: unknown, arg1: number, arg2: number) => void }).method_2840(var5, var6 - 1, var7);
    }
    field_6583.field_2371.method_3489(var1);
};

// 789 obf: bootstrap.ia._ffs._bdk
class_139.field_2544.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6583.field_3253.createInventory(var1, var3);
    const var5 = arg0.method_46();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.method_330();
        let var8 = arg0.method_322();
        if (var8 === 255) {
            var8 = arg0.method_350();
        }
        var4.method_2840(var6, var7 - 1, var8);
    }
    field_6583.field_2371.method_3489(var1);
};

// 789 obf: bootstrap.ia._fhl._bdk
class_139.field_2572.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6583.field_3253.closeInventory(var1, var3);
    field_6583.field_2371.method_3489(var1);
};

// 789 obf: bootstrap.ia._fis._bdk
class_139.field_2592.method_2309 = (arg0, arg1): void => {
    field_6583.field_3813.method_1086(arg0);
};
