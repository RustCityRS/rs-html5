import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { StockmarketManager } from '../../logic/stockmarket/StockmarketManager';
import type { TransmissionManager } from '../TransmissionManager';
import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.byt.a
let field_6782: {
    // 854 obf: bootstrap._cls
    field_3416: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
    // 854 obf: bootstrap._cnj
    field_3844: typeof StockmarketManager;
};

// 854 obf: bootstrap.byt.b
// 854 obf: bootstrap.byt
export class Inventories_ {
    private constructor() {}

    // 854 obf: bootstrap.byt._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cls
        field_3416: typeof InventoryManager;
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
        // 854 obf: bootstrap._cnj
        field_3844: typeof StockmarketManager;
    }): void {
        field_6782 = arg0;
    }
}

// 854 obf: bootstrap.vu._fgm._bds
ServerProt.field_2397.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6782.field_3416.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6782.field_3416.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_167();
        const var6 = arg0.method_112();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_2232: (arg0: unknown, arg1: number, arg2: number) => void }).method_2232(var5, var6 - 1, var7);
    }
    field_6782.field_3351.setInvTransmitted(var1);
};

// 854 obf: bootstrap.vu._fgo._bds
ServerProt.field_2398.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6782.field_3416.createInventory(var1, var3);
    const var5 = arg0.method_112();
    for (let var6 = 0; var6 < var5; var6++) {
        let var7 = arg0.method_192();
        if (var7 === 255) {
            var7 = arg0.method_217();
        }
        const var8 = arg0.method_200();
        var4.method_2232(var6, var8 - 1, var7);
    }
    field_6782.field_3351.setInvTransmitted(var1);
};

// 854 obf: bootstrap.vu._fig._bds
ServerProt.field_2426.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6782.field_3416.closeInventory(var1, var3);
    field_6782.field_3351.setInvTransmitted(var1);
};

// 854 obf: bootstrap.vu._fjl._bds
ServerProt.field_2447.handler = (arg0, arg1): void => {
    field_6782.field_3844.method_1047(arg0);
};
