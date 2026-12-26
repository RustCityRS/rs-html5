import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { class_11 } from '../../../unidentified/class_11';
import type { class_120 } from '../../../unidentified/class_120';
import type { Packet } from '../../../bytepacking/Packet';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.pv.a
let field_6026: {
    // 822 obf: bootstrap._clc
    field_3246: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;
    // 822 obf: bootstrap._cmr
    field_3407: typeof class_11;
};

// 822 obf: bootstrap.pv.b
// 822 obf: bootstrap.pv
export class Inventories {
    private constructor() {}

    // 822 obf: bootstrap.pv._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clc
        field_3246: typeof InventoryManager;
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;
        // 822 obf: bootstrap._cmr
        field_3407: typeof class_11;
    }): void {
        field_6026 = arg0;
    }
}

// 822 obf: bootstrap.tk._fiy._bdy
class_137.field_2187.method_2159 = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6026.field_3246.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6026.field_3246.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_833();
        const var6 = arg0.method_116();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_3093: (arg0: unknown, arg1: number, arg2: number) => void }).method_3093(var5, var6 - 1, var7);
    }
    field_6026.field_3103.method_3092(var1);
};

// 822 obf: bootstrap.tk._fja._bdy
class_137.field_2188.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6026.field_3246.createInventory(var1, var3);
    const var5 = arg0.method_116();
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = arg0.method_857();
        if (var7 === 255) {
            var7 = arg0.method_884();
        }
        const var8 = arg0.method_865();
        var4.method_3093(var6, var8 - 1, var7);
    }
    field_6026.field_3103.method_3092(var1);
};

// 822 obf: bootstrap.tk._fkw._bdy
class_137.field_2216.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6026.field_3246.closeInventory(var1, var3);
    field_6026.field_3103.method_3092(var1);
};

// 822 obf: bootstrap.tk._fma._bdy
class_137.field_2236.method_2159 = (arg0, arg1): void => {
    field_6026.field_3407.method_1316(arg0);
};
