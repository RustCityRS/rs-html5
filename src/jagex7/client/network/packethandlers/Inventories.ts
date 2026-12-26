import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { class_15 } from '../../../unidentified/class_15';
import type { TransmissionManager } from '../TransmissionManager';
import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.bvo.a
let field_6775: {
    // 831 obf: bootstrap._cly
    field_3502: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;
    // 831 obf: bootstrap._cnm
    field_4211: typeof class_15;
};

// 831 obf: bootstrap.bvo.b
// 831 obf: bootstrap.bvo
export class Inventories_ {
    private constructor() {}

    // 831 obf: bootstrap.bvo._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cly
        field_3502: typeof InventoryManager;
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;
        // 831 obf: bootstrap._cnm
        field_4211: typeof class_15;
    }): void {
        field_6775 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fjn._bel
ServerProt.field_112.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_6775.field_3502.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_6775.field_3502.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.method_232();
        const var6 = arg0.method_226();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_3562: (arg0: unknown, arg1: number, arg2: number) => void }).method_3562(var5, var6 - 1, var7);
    }
    field_6775.field_2485.setInvTransmitted(var1);
};

// 831 obf: bootstrap.cbl._fjp._bel
ServerProt.field_113.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_6775.field_3502.createInventory(var1, var3);
    const var5 = arg0.method_226();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.method_226();
        let var8 = arg0.method_259();
        if (var8 === 255) {
            var8 = arg0.method_286();
        }
        var4.method_3562(var6, var7 - 1, var8);
    }
    field_6775.field_2485.setInvTransmitted(var1);
};

// 831 obf: bootstrap.cbl._flh._bel
ServerProt.field_143.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_6775.field_3502.closeInventory(var1, var3);
    field_6775.field_2485.setInvTransmitted(var1);
};

// 831 obf: bootstrap.cbl._fms._bel
ServerProt.field_164.handler = (arg0, arg1): void => {
    field_6775.field_4211.method_1177(arg0);
};
