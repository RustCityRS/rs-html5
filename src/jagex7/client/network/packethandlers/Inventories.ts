import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { StockmarketManager } from '../../logic/stockmarket/StockmarketManager';
import type { TransmissionManager } from '../TransmissionManager';
import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.bbi.a
let field_6298: {
    // 855 obf: bootstrap._ckz
    field_3125: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
    // 855 obf: bootstrap._cmm
    field_3649: typeof StockmarketManager;
};

// 855 obf: bootstrap.bbi.b
// 855 obf: bootstrap.bbi
export class Inventories {
    private constructor() {}

    // 855 obf: bootstrap.bbi._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ckz
        field_3125: typeof InventoryManager;
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
        // 855 obf: bootstrap._cmm
        field_3649: typeof StockmarketManager;
    }): void {
        field_6298 = arg0;
    }
}

// 855 obf: bootstrap.zs._fft._bdo
ServerProt.field_2507.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6298.field_3125.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6298.field_3125.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_652();
        const var6 = arg0.method_142();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_3396: (arg0: unknown, arg1: number, arg2: number) => void }).method_3396(var5, var6 - 1, var7);
    }
    field_6298.field_2489.setInvTransmitted(var1);
};

// 855 obf: bootstrap.zs._ffv._bdo
ServerProt.field_2508.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6298.field_3125.createInventory(var1, var3);
    const var5 = arg0.method_142();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.method_686();
        let var8 = arg0.method_678();
        if (var8 === 255) {
            var8 = arg0.method_705();
        }
        var4.method_3396(var6, var7 - 1, var8);
    }
    field_6298.field_2489.setInvTransmitted(var1);
};

// 855 obf: bootstrap.zs._fhn._bdo
ServerProt.field_2535.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6298.field_3125.closeInventory(var1, var3);
    field_6298.field_2489.setInvTransmitted(var1);
};

// 855 obf: bootstrap.zs._fit._bdo
ServerProt.field_2555.handler = (arg0, arg1): void => {
    field_6298.field_3649.method_1407(arg0);
};
