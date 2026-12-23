// 858 bootstrap.bzd (module 738)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

ServerProt.UPDATE_INV_PARTIAL.handler = (packet, size) => {
    const k = packet.g2();
    const e = packet.g1();
    const i = (e & 1) === 1;
    let inventory = client.inventoryManager.getInventory(k, i);
    if (inventory === null) {
        inventory = client.inventoryManager.createInventory(k, i);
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
        inventory.updateSlot(m, n - 1, h);
    }
    client.transmissionManager.setInvTransmitted(k);
};
ServerProt.UPDATE_INV_FULL.handler = (packet, size) => {
    const k = packet.g2();
    const e = packet.g1();
    const i = (e & 1) === 1;
    const d = client.inventoryManager.createInventory(k, i);
    const n = packet.g2();
    for (let m = 0; m < n; m++) {
        const o = packet.g2_alt1();
        let h = packet.g1();
        if (h === 255) {
            h = packet.g4_alt2();
        }
        d.updateSlot(m, o - 1, h);
    }
    client.transmissionManager.setInvTransmitted(k);
};
ServerProt.UPDATE_INV_STOP_TRANSMIT.handler = (packet, size) => {
    const e = packet.g2();
    const d = packet.g1();
    const h = (d & 1) === 1;
    client.inventoryManager.closeInventory(e, h);
    client.transmissionManager.setInvTransmitted(e);
};
ServerProt.UPDATE_STOCKMARKET_SLOT.handler = (packet, size) => {
    client.stockmarketManager.updateData(packet);
};
