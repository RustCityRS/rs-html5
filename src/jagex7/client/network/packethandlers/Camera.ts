// 858 bootstrap.ua (module 728)
import { quat4 } from '../../../glMatrix/quat4';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { MapConstants } from '../../../constants/MapConstants';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
export const Camera = {} as { init: typeof init };
const d = quat4.create();
const c = new Float64Array(3);
let client;
const init = function (g) {
    client = g;
};
Camera.init = init;
ServerProt.CAMERA_UPDATE.handler = function (packet, size) {
    client.mainLogicManager.member8952().member6102(packet, size, client);
    client.transmissionManager.member9047();
};
ServerProt.CAM2_ENABLE.handler = function (packet, size) {
    const g = packet.g1() === 1;
    client.mainLogicManager.member8955(g);
};
ServerProt.CAM_RESET.handler = function (packet, size) {
    client.mainLogicManager.member7727(client.gameStateManager.getGraphicsDefaults().member7728());
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_FORCEANGLE.handler = function (packet, size) {
    const i = packet.g2_alt1();
    const h = packet.g2_alt1();
    CameraHelpers.member4672(h, i, 0, d);
    client.mainLogicManager.member8953().member8810(d);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_MOVETO.handler = function (packet, size) {
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    const h = (packet.g1_alt3() + worldOrigin.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const i = (packet.g1_alt1() + worldOrigin.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    let r = packet.g2_alt2() << MapConstants.TILE_BITS_SCALE;
    const n = packet.g1();
    const o = packet.g1_alt1();
    const g = client.mainLogicManager.member8967(i, h);
    if (g === -1) {
        return true;
    }
    r += g;
    const k = client.mainLogicManager.member8951();
    client.mainLogicManager.member8954().member3621(c);
    if (k) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().moveTo(i, h, r, n, o, true, c);
    if (k) {
        client.mainLogicManager.member8952().member8907(c);
        client.mainLogicManager.member8953().lookAt(c[0], c[2], c[1], n, CameraHelpers.member4669, true, c);
    }
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_LOOKAT.handler = function (packet, size) {
    const worldOrigin = client.mainLogicManager.getWorldOrigin();
    const h = (packet.g1_alt3() + worldOrigin.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const i = (packet.g1_alt2() + worldOrigin.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    let r = packet.g2_alt3() << MapConstants.TILE_BITS_SCALE;
    const n = packet.g1_alt2();
    const o = packet.g1_alt3();
    const g = client.mainLogicManager.member8967(i, h);
    if (g === -1) {
        return true;
    }
    r += g;
    const k = client.mainLogicManager.member8951();
    client.mainLogicManager.member8954().member8907(c);
    if (k) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().lookAt(i, h, r, n, o, true, c);
    if (k) {
        client.mainLogicManager.member8952().member3621(c);
        client.mainLogicManager.member8953().moveTo(c[0], c[2], c[1], n, CameraHelpers.member4669, true, c);
    }
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_SMOOTHRESET.handler = function (packet, size) {
    if (client.gameStateManager.getGraphicsDefaults().member7728()) {
        client.mainLogicManager.member8957();
    } else {
        if (!client.mainLogicManager.member8953().ready()) {
            return;
        }
        client.mainLogicManager.member8953().member8938(client.getUserDetails().getPlayer(), client.gameStateManager.getGameCycle());
    }
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_SHAKE.handler = function (packet, size) {
    const j = packet.g2();
    const n = packet.g1();
    const i = packet.g1_alt2();
    const g = packet.g1_alt1();
    const o = packet.g1_alt1();
    const q = {
        member3672: i,
        random: g,
        member4620: o,
        member8853: n,
        position: j
    };
    const k = OldShake(q);
    client.mainLogicManager.member8953().member8886(k);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CAM_REMOVEROOF.handler = function (packet, size) {
    const coord = packet.g4s_alt3();
    client.mainLogicManager.member3930(coord !== -1);
    client.delayedStateChange.incrementVerifyID();
};
