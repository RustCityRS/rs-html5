import type { Inventory } from '../../../game/runetek5/inventories/Inventory';
import type { StockmarketManager } from '../../logic/stockmarket/StockmarketManager';
import type { Packet } from '../../../bytepacking/Packet';
import type { InventoryManager } from '../../../game/runetek5/inventories/InventoryManager';
import type { TransmissionManager } from '../TransmissionManager';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bzd.a
let field_4981: {
    // 858 obf: bootstrap._cml
    inventoryManager: {
        getInventory: (arg0: number, arg1: boolean) => unknown;
        createInventory: (arg0: number, arg1: boolean) => Inventory;
        closeInventory: (arg0: number, arg1: boolean) => void;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._cnv
    stockmarketManager: typeof StockmarketManager;
};

// 858 obf: bootstrap.bzd.b
// 858 obf: bootstrap.bzd
export class Inventories_ {
    private constructor() {}

    // 858 obf: bootstrap.bzd._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cml
        inventoryManager: typeof InventoryManager;
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._cnv
        stockmarketManager: typeof StockmarketManager;
    }): void {
        field_4981 = arg0;
    }
}

// 858 obf: bootstrap.bih._ffq._bec
ServerProt.UPDATE_INV_PARTIAL.handler = (arg0: Packet, arg1: number): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    let var4 = field_4981.inventoryManager.getInventory(var1, var3);
    if (var4 === null) {
        var4 = field_4981.inventoryManager.createInventory(var1, var3);
    }
    while (arg0.getPos() < arg1) {
        const var5 = arg0.gSmart1or2();
        const var6 = arg0.g2();
        let var7 = 0;
        if (var6 !== 0) {
            var7 = arg0.g1();
            if (var7 === 255) {
                var7 = arg0.g4();
            }
        }
        (var4 as { method_2110: (arg0: number, arg1: number, arg2: number) => void }).method_2110(var5, var6 - 1, var7);
    }
    field_4981.transmissionManager.setInvTransmitted(var1);
};

// 858 obf: bootstrap.bih._ffs._bec
ServerProt.UPDATE_INV_FULL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    const var4 = field_4981.inventoryManager.createInventory(var1, var3);
    const var5 = arg0.g2();
    for (let var6 = 0; var6 < var5; var6++) {
        const var7 = arg0.g2_alt3();
        let var8 = arg0.g1_alt1();
        if (var8 === 255) {
            var8 = arg0.g4_alt1();
        }
        var4.method_2110(var6, var7 - 1, var8);
    }
    field_4981.transmissionManager.setInvTransmitted(var1);
};

// 858 obf: bootstrap.bih._fhk._bec
ServerProt.UPDATE_INV_STOP_TRANSMIT.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g1();
    const var3 = (var2 & 1) === 1;
    field_4981.inventoryManager.closeInventory(var1, var3);
    field_4981.transmissionManager.setInvTransmitted(var1);
};

// 858 obf: bootstrap.bih._fiq._bec
ServerProt.UPDATE_STOCKMARKET_SLOT.handler = (arg0, arg1): void => {
    field_4981.stockmarketManager.updateData(arg0);
};
