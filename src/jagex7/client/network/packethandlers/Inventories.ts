// 858 bootstrap.bzd (module 738)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
export const Inventories = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Inventories.init = init;
ServerProt.UPDATE_INV_PARTIAL.handler = function (packet, size) {
    const k = packet.g2();
    const e = packet.g1();
    const i = (e & 1) === 1;
    let inventory = a.inventoryManager.getInventory(k, i);
    if (inventory === null) {
        inventory = a.inventoryManager.createInventory(k, i);
    }
    while (packet.getPos() < size) {
        const m = packet.gSmart1or2();
        const n = packet.g2();
        let h = 0;
        if (n !== 0) {
            h = packet.g1();
            if (h === 255) {
                h = packet.g4();
            }
        }
        inventory.member8360(m, n - 1, h);
    }
    a.transmissionManager.setInvTransmitted(k);
};
ServerProt.UPDATE_INV_FULL.handler = function (packet, size) {
    const k = packet.g2();
    const e = packet.g1();
    const i = (e & 1) === 1;
    const d = a.inventoryManager.createInventory(k, i);
    const n = packet.g2();
    for (let m = 0; m < n; m++) {
        const o = packet.g2_alt1();
        let h = packet.g1();
        if (h === 255) {
            h = packet.g4_alt2();
        }
        d.member8360(m, o - 1, h);
    }
    a.transmissionManager.setInvTransmitted(k);
};
ServerProt.UPDATE_INV_STOP_TRANSMIT.handler = function (packet, size) {
    const e = packet.g2();
    const d = packet.g1();
    const h = (d & 1) === 1;
    a.inventoryManager.closeInventory(e, h);
    a.transmissionManager.setInvTransmitted(e);
};
ServerProt.UPDATE_STOCKMARKET_SLOT.handler = function (packet, size) {
    a.stockmarketManager.updateData(packet);
};
