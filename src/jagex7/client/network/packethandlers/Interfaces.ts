// 858 bootstrap.cbq (module 736)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SubInterface } from '../../interface/SubInterface';
import { SubInterfaceActivePlayer } from '../../interface/SubInterfaceActivePlayer';
import { SubInterfaceActiveNPC } from '../../interface/SubInterfaceActiveNPC';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';
import { SubInterfaceActiveObj } from '../../interface/SubInterfaceActiveObj';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
export const Interfaces = {} as { init: typeof init };
let client;
const init = function (d) {
    client = d;
};
Interfaces.init = init;
ServerProt.IF_SETPOSITION.handler = function (packet, size) {
    const h = packet.g2s_alt3();
    const d = packet.g2s_alt3();
    const com = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentPosition(true, com, h, d);
};
ServerProt.IF_SETSCROLLPOS.handler = function (packet, size) {
    const e = packet.g2_alt2();
    const com = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentScrollPos(true, com, e);
};
ServerProt.IF_OPENTOP.handler = function (packet, size) {
    const k = packet.g4_alt1();
    const g = packet.g4_alt2();
    const h = packet.g4();
    const d = packet.g1_alt2();
    const itf = packet.g2_alt2();
    const e = packet.g4();
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.resetInterfaceAnimations(itf);
    client.interfaceManager.openTopLevelInterface(itf);
};
ServerProt.IF_OPENSUB.handler = function (packet, size) {
    const k = packet.g4_alt3();
    const itf = packet.g2_alt3();
    const n = packet.g4();
    const kind = packet.g1_alt1();
    const j = packet.g4_alt1();
    const layer = packet.g4_alt3();
    const m = packet.g4_alt1();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.member7628().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const sub = SubInterface({
        itf,
        layer$1: layer,
        kind,
        member8688: false
    });
    client.interfaceManager.openSubInterface(sub, false);
};
ServerProt.IF_OPENSUB_ACTIVE_PLAYER.handler = function (packet, size) {
    const j = packet.g4();
    const n = packet.g4_alt1();
    const player = packet.g2_alt3();
    const kind = packet.g1_alt2();
    const layer = packet.g4_alt2();
    const k = packet.g4();
    const o = packet.g4_alt2();
    const itf = packet.g2_alt1();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.member7628().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const sub = SubInterfaceActivePlayer({
        itf,
        layer$1: layer,
        kind,
        member8688: false,
        player,
        playerList: client.playerList,
        scriptRunner: client.scriptRunner
    });
    client.interfaceManager.openSubInterface(sub, false);
};
ServerProt.IF_OPENSUB_ACTIVE_NPC.handler = function (packet, size) {
    const k = packet.g4_alt1();
    const kind = packet.g1_alt1();
    const layer = packet.g4_alt3();
    const o = packet.g4_alt1();
    const npc = packet.g2();
    const j = packet.g4_alt3();
    const n = packet.g4();
    const itf = packet.g2_alt3();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.member7628().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const q = SubInterfaceActiveNPC({
        itf,
        layer$1: layer,
        kind,
        member8688: false,
        npc,
        npcList: client.npcList,
        scriptRunner: client.scriptRunner
    });
    client.interfaceManager.openSubInterface(q, false);
};
ServerProt.IF_OPENSUB_ACTIVE_LOC.handler = function (packet, size) {
    const q = packet.g4_alt2();
    const o = packet.g2_alt1();
    const r = packet.g4_alt1();
    const s = packet.g4();
    const t = packet.g4_alt2();
    const u = packet.g1_alt3();
    const m = u >> 2;
    const k = u & 3;
    const i = packet.g4();
    const coordGrid = new CoordGrid(packet.g4_alt1());
    const h = packet.g1_alt2();
    const d = packet.g4_alt1();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.member7628().getInterface(o, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const e = ChangeLocationRequest({
        type: d,
        level: coordGrid.level,
        tileX$0: coordGrid.x,
        tileZ$0: coordGrid.z,
        angle: k,
        shape: m,
        layer$0: LocShape.getLayer(m)
    });
    const v = SubInterfaceActiveLoc({
        itf: o,
        layer$1: i,
        kind: h,
        member8688: false,
        member9878: e,
        scriptRunner: client.scriptRunner,
        sceneManager: client.sceneManager
    });
    client.interfaceManager.openSubInterface(v, false);
};
ServerProt.IF_OPENSUB_ACTIVE_OBJ.handler = function (packet, size) {
    const e = packet.g1_alt2();
    const k = packet.g2_alt1();
    const n = packet.g4_alt2();
    const coordGrid = new CoordGrid(packet.g4_alt2());
    const g = packet.g4();
    const m = packet.g4_alt1();
    const q = packet.g4_alt3();
    const h = packet.g2_alt1();
    const o = packet.g4_alt3();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.member7628().getInterface(k, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const r = SubInterfaceActiveObj({
        itf: k,
        layer$1: g,
        kind: e,
        member8688: false,
        member7790: h,
        position: coordGrid,
        scriptRunner: client.scriptRunner,
        objStackManager: client.objStackManager
    });
    client.interfaceManager.openSubInterface(r, false);
};
ServerProt.IF_CLOSESUB.handler = function (packet, size) {
    const g = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    const d = client.interfaceManager.member8725(g);
    if (d !== undefined) {
        client.interfaceManager.closeSubInterface(d, true, false);
    }
    client.interfaceManager.member7347(null);
};
ServerProt.IF_MOVESUB.handler = function (packet, size) {
    const g = packet.g4_alt2();
    const j = packet.g4();
    client.delayedStateChange.incrementVerifyID();
    const d = client.interfaceManager.member8725(g);
    const i = client.interfaceManager.member8725(j);
    if (i !== undefined) {
        const e = d === undefined || i.getInterfaceID() !== d.getInterfaceID();
        client.interfaceManager.closeSubInterface(i, e, false);
    }
    if (d !== undefined) {
        client.interfaceManager.member9155(d, j);
    }
};
ServerProt.IF_SETEVENTS.handler = function (packet, size) {
    let e = packet.g2_alt1();
    let h = packet.g2_alt3();
    const d = packet.g4_alt1();
    const i = packet.g4_alt1();
    if (e === 65535) {
        e = -1;
    }
    if (h === 65535) {
        h = -1;
    }
    const staticComponent = client.interfaceManager.member7628().getStaticComponent(i);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.member9156(i, e, h, d, undefined);
};
ServerProt.IF_SETTARGETPARAM.handler = function (packet, size) {
    let g = packet.g2_alt3();
    if (g === 65535) {
        g = -1;
    }
    const k = packet.g2_alt1();
    const h = packet.g4_alt2();
    let d = packet.g2_alt1();
    if (d === 65535) {
        d = -1;
    }
    const staticComponent = client.interfaceManager.member7628().getStaticComponent(h);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.member9156(h, d, g, undefined, k);
};
ServerProt.IF_SETTEXT.handler = function (packet, size) {
    const g = packet.gjstr();
    const e = packet.g4_alt2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7529(true, e, g);
};
ServerProt.IF_SETHIDE.handler = function (packet, size) {
    const g = packet.g4_alt1();
    const d = packet.g1_alt2() === 1;
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7512(true, g, d);
};
ServerProt.IF_SETGRAPHIC.handler = function (packet, size) {
    const g = packet.g4();
    const d = packet.g4s_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7525(true, g, d);
};
ServerProt.IF_SET_HTTP_IMAGE.handler = function (packet, size) {
    const d = packet.g4s_alt2();
    const g = packet.g4_alt3();
    const staticComponent = client.interfaceManager.member7628().getStaticComponent(g);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    staticComponent.member6948(d);
};
ServerProt.IF_SETPLAYERMODEL_OTHER.handler = function (packet, size) {
    const d = packet.g2_alt3();
    const h = packet.g4_alt2();
    const e = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7526(true, h, ComponentModelType.PLAYER_BODY, d, e);
};
ServerProt.IF_SETPLAYERMODEL_SELF.handler = function (packet, size) {
    const e = packet.g4();
    client.delayedStateChange.member7526(true, e, ComponentModelType.PLAYER_BODY, client.getUserDetails().getSlotID(), 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERMODEL_SNAPSHOT.handler = function (packet, size) {
    let d = packet.g1_alt2();
    d = -d - 2;
    const g = packet.g4();
    client.delayedStateChange.member7526(true, g, ComponentModelType.PLAYER_BODY, d, 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETMODEL.handler = function (packet, size) {
    const h = packet.g4s();
    const e = packet.g4();
    client.delayedStateChange.member7526(true, e, ComponentModelType.MODEL, h, -1);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETANIM.handler = function (packet, size) {
    const g = packet.g4();
    const d = packet.g4s_alt1();
    client.delayedStateChange.member7531(true, g, d);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETNPCHEAD.handler = function (packet, size) {
    const g = packet.g4s_alt3();
    const e = packet.g4_alt2();
    client.delayedStateChange.member7526(true, e, ComponentModelType.NPC_HEAD, g, -1);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD.handler = function (packet, size) {
    const e = packet.g4_alt1();
    client.delayedStateChange.member7526(true, e, ComponentModelType.PLAYER_HEAD, client.getUserDetails().getSlotID(), 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD_OTHER.handler = function (packet, size) {
    const e = packet.g4s_alt3();
    const d = packet.g2_alt2();
    const h = packet.g4();
    client.delayedStateChange.member7526(true, h, ComponentModelType.PLAYER_HEAD, d, e);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD_IGNOREWORN.handler = function (packet, size) {
    const h = packet.g4_alt1();
    const g = packet.g2_alt2();
    const j = packet.g2();
    const e = packet.g2_alt2();
    client.delayedStateChange.member7526(true, h, ComponentModelType.PLAYER_HEAD_IGNORE_WORN, (j << 16) | g, e);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETOBJECT.handler = function (packet, size) {
    const d = packet.g4();
    const i = packet.g4_alt1();
    let o = packet.g2_alt1();
    if (o === 65535) {
        o = -1;
    }
    const staticComponent = client.interfaceManager.member7628().getStaticComponent(i);
    if (staticComponent === null) {
        return true;
    }
    let configType;
    if (staticComponent !== null && staticComponent.member2776() === ComponentType.MODEL) {
        configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, o);
        if (configType === null) {
            return true;
        }
    }
    client.delayedStateChange.member7514(true, i, o, d);
    if (staticComponent !== null && staticComponent.member2776() === ComponentType.MODEL) {
        const m = configType.get2dAngle();
        const h = configType.get2dOffset();
        const description = configType.getDescription();
        client.delayedStateChange.member7515(true, i, m[0], m[1], description);
        client.delayedStateChange.member7516(true, i, h[0], h[1], m[2]);
    }
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETTEXTFONT.handler = function (packet, size) {
    const g = packet.g4_alt1();
    const d = packet.g4_alt2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7530(true, g, d);
};
ServerProt.IF_SETCOLOUR.handler = function (packet, size) {
    const h = packet.g2_alt3();
    const k = packet.g4_alt3();
    const g = (h >> 10) & 31,
        j = (h >> 5) & 31,
        d = h & 31;
    const e = (g << 19) + (j << 11) + (d << 3);
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7513(true, k, e);
};
ServerProt.IF_SETRECOL.handler = function (packet, size) {
    const i = packet.g4_alt2();
    const h = packet.g2_alt2();
    const e = packet.g1_alt2();
    const d = packet.g2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7505(true, i, e, h, d);
};
ServerProt.IF_SETRETEX.handler = function (packet, size) {
    const d = packet.g2_alt3();
    const e = packet.g1_alt2();
    const i = packet.g2_alt3();
    const h = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7506(true, h, e, i, d);
};
ServerProt.IF_SETCLICKMASK.handler = function (packet, size) {
    const d = packet.g1() == 1;
    const g = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7528(true, g, d);
};
ServerProt.IF_SETTEXTANTIMACRO.handler = function (packet, size) {
    const g = packet.g4_alt3();
    const d = packet.g1_alt2() == 1;
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7527(true, g, d);
};
ServerProt.TRIGGER_ONDIALOGABORT.handler = function (packet, size) {
    client.interfaceManager.member9160(0);
};
ServerProt.IF_SETANGLE.handler = function (packet, size) {
    const g = packet.g2_alt1();
    const i = packet.g2();
    const h = packet.g4_alt1();
    const d = packet.g2_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.member7515(true, h, g, i, d);
};
