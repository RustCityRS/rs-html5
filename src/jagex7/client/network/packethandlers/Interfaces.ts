// 858 bootstrap.cbq (module 736)
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import { client } from '../PacketContext';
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
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';

ServerProt.IF_SETPOSITION.handler = (packet, size) => {
    const h = packet.g2s_alt3();
    const d = packet.g2s_alt3();
    const com = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentPosition(true, com, h, d);
};
ServerProt.IF_SETSCROLLPOS.handler = (packet, size) => {
    const e = packet.g2_alt2();
    const com = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentScrollPos(true, com, e);
};
ServerProt.IF_OPENTOP.handler = (packet, size) => {
    packet.g4_alt1();
    packet.g4_alt2();
    packet.g4();
    packet.g1_alt2();
    const itf = packet.g2_alt2();
    packet.g4();
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.resetInterfaceAnimations(itf);
    client.interfaceManager.openTopLevelInterface(itf);
};
ServerProt.IF_OPENSUB.handler = (packet, size) => {
    packet.g4_alt3();
    const itf = packet.g2_alt3();
    packet.g4();
    const kind = packet.g1_alt1();
    packet.g4_alt1();
    const layer = packet.g4_alt3();
    packet.g4_alt1();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.getInterfaceList().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const sub = new SubInterface({
        itf,
        layer$1: layer,
        kind,
        member8688: false
    });
    client.interfaceManager.openSubInterface(sub, false);
};
ServerProt.IF_OPENSUB_ACTIVE_PLAYER.handler = (packet, size) => {
    packet.g4();
    packet.g4_alt1();
    const player = packet.g2_alt3();
    const kind = packet.g1_alt2();
    const layer = packet.g4_alt2();
    packet.g4();
    packet.g4_alt2();
    const itf = packet.g2_alt1();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.getInterfaceList().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const sub = new SubInterfaceActivePlayer({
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
ServerProt.IF_OPENSUB_ACTIVE_NPC.handler = (packet, size) => {
    packet.g4_alt1();
    const kind = packet.g1_alt1();
    const layer = packet.g4_alt3();
    packet.g4_alt1();
    const npc = packet.g2();
    packet.g4_alt3();
    packet.g4();
    const itf = packet.g2_alt3();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.getInterfaceList().getInterface(itf, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const q = new SubInterfaceActiveNPC({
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
ServerProt.IF_OPENSUB_ACTIVE_LOC.handler = (packet, size) => {
    packet.g4_alt2();
    const o = packet.g2_alt1();
    packet.g4_alt1();
    packet.g4();
    packet.g4_alt2();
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
    if (client.interfaceManager.getInterfaceList().getInterface(o, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const e = new ChangeLocationRequest({
        type: d,
        level: coordGrid.level,
        tileX$0: coordGrid.x,
        tileZ$0: coordGrid.z,
        angle: k,
        shape: m,
        layer$0: LocShape.getLayer(m)
    });
    const v = new SubInterfaceActiveLoc({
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
ServerProt.IF_OPENSUB_ACTIVE_OBJ.handler = (packet, size) => {
    const e = packet.g1_alt2();
    const k = packet.g2_alt1();
    packet.g4_alt2();
    const coordGrid = new CoordGrid(packet.g4_alt2());
    const g = packet.g4();
    packet.g4_alt1();
    packet.g4_alt3();
    const h = packet.g2_alt1();
    packet.g4_alt3();
    if (!client.interfaceManager.member9121()) {
        return true;
    }
    if (client.interfaceManager.getInterfaceList().getInterface(k, false, undefined) === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    const r = new SubInterfaceActiveObj({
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
ServerProt.IF_CLOSESUB.handler = (packet, size) => {
    const g = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    const d = client.interfaceManager.member8725(g);
    if (d !== undefined) {
        client.interfaceManager.closeSubInterface(d, true, false);
    }
    client.interfaceManager.member7347(null);
};
ServerProt.IF_MOVESUB.handler = (packet, size) => {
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
ServerProt.IF_SETEVENTS.handler = (packet, size) => {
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
    const staticComponent = client.interfaceManager.getInterfaceList().getStaticComponent(i);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.member9156(i, e, h, d, undefined);
};
ServerProt.IF_SETTARGETPARAM.handler = (packet, size) => {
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
    const staticComponent = client.interfaceManager.getInterfaceList().getStaticComponent(h);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    client.interfaceManager.member9156(h, d, g, undefined, k);
};
ServerProt.IF_SETTEXT.handler = (packet, size) => {
    const g = packet.gjstr();
    const e = packet.g4_alt2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentText(true, e, g);
};
ServerProt.IF_SETHIDE.handler = (packet, size) => {
    const g = packet.g4_alt1();
    const d = packet.g1_alt2() === 1;
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentHidden(true, g, d);
};
ServerProt.IF_SETGRAPHIC.handler = (packet, size) => {
    const g = packet.g4();
    const d = packet.g4s_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentGraphic(true, g, d);
};
ServerProt.IF_SET_HTTP_IMAGE.handler = (packet, size) => {
    const d = packet.g4s_alt2();
    const g = packet.g4_alt3();
    const staticComponent = client.interfaceManager.getInterfaceList().getStaticComponent(g);
    if (staticComponent === null) {
        return true;
    }
    client.delayedStateChange.incrementVerifyID();
    if (staticComponent.isSprite()) {
        staticComponent.member6948(d);
    }
};
ServerProt.IF_SETPLAYERMODEL_OTHER.handler = (packet, size) => {
    const d = packet.g2_alt3();
    const h = packet.g4_alt2();
    const e = packet.g4_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentModel(true, h, ComponentModelType.PLAYER_BODY, d, e);
};
ServerProt.IF_SETPLAYERMODEL_SELF.handler = (packet, size) => {
    const e = packet.g4();
    client.delayedStateChange.setComponentModel(true, e, ComponentModelType.PLAYER_BODY, client.getUserDetails().getSlotID(), 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERMODEL_SNAPSHOT.handler = (packet, size) => {
    let d = packet.g1_alt2();
    d = -d - 2;
    const g = packet.g4();
    client.delayedStateChange.setComponentModel(true, g, ComponentModelType.PLAYER_BODY, d, 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETMODEL.handler = (packet, size) => {
    const h = packet.g4s();
    const e = packet.g4();
    client.delayedStateChange.setComponentModel(true, e, ComponentModelType.MODEL, h, -1);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETANIM.handler = (packet, size) => {
    const g = packet.g4();
    const d = packet.g4s_alt1();
    client.delayedStateChange.setComponentModelAnimation(true, g, d);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETNPCHEAD.handler = (packet, size) => {
    const g = packet.g4s_alt3();
    const e = packet.g4_alt2();
    client.delayedStateChange.setComponentModel(true, e, ComponentModelType.NPC_HEAD, g, -1);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD.handler = (packet, size) => {
    const e = packet.g4_alt1();
    client.delayedStateChange.setComponentModel(true, e, ComponentModelType.PLAYER_HEAD, client.getUserDetails().getSlotID(), 0);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD_OTHER.handler = (packet, size) => {
    const e = packet.g4s_alt3();
    const d = packet.g2_alt2();
    const h = packet.g4();
    client.delayedStateChange.setComponentModel(true, h, ComponentModelType.PLAYER_HEAD, d, e);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETPLAYERHEAD_IGNOREWORN.handler = (packet, size) => {
    const h = packet.g4_alt1();
    const g = packet.g2_alt2();
    const j = packet.g2();
    const e = packet.g2_alt2();
    client.delayedStateChange.setComponentModel(true, h, ComponentModelType.PLAYER_HEAD_IGNORE_WORN, (j << 16) | g, e);
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETOBJECT.handler = (packet, size) => {
    const d = packet.g4();
    const i = packet.g4_alt1();
    let o = packet.g2_alt1();
    if (o === 65535) {
        o = -1;
    }
    const staticComponent = client.interfaceManager.getInterfaceList().getStaticComponent(i);
    if (staticComponent === null) {
        return true;
    }
    let configType: ObjType | null;
    if (staticComponent !== null && staticComponent.isModel()) {
        configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, o);
        if (configType === null) {
            return true;
        }
    }
    client.delayedStateChange.setComponentObject(true, i, o, d);
    if (staticComponent !== null && staticComponent.isModel()) {
        const m = configType.angle2d;
        const h = configType.offset2d;
        const zoom2d = configType.zoom2d;
        client.delayedStateChange.setComponentModelAngles(true, i, m[0], m[1], zoom2d);
        client.delayedStateChange.setComponentModelOffsets(true, i, h[0], h[1], m[2]);
    }
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.IF_SETTEXTFONT.handler = (packet, size) => {
    const g = packet.g4_alt1();
    const d = packet.g4_alt2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentFont(true, g, d);
};
ServerProt.IF_SETCOLOUR.handler = (packet, size) => {
    const h = packet.g2_alt3();
    const k = packet.g4_alt3();
    const g = (h >> 10) & 31,
        j = (h >> 5) & 31,
        d = h & 31;
    const e = (g << 19) + (j << 11) + (d << 3);
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentColour(true, k, e);
};
ServerProt.IF_SETRECOL.handler = (packet, size) => {
    const i = packet.g4_alt2();
    const h = packet.g2_alt2();
    const e = packet.g1_alt2();
    const d = packet.g2();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentRecolour(true, i, e, h, d);
};
ServerProt.IF_SETRETEX.handler = (packet, size) => {
    const d = packet.g2_alt3();
    const e = packet.g1_alt2();
    const i = packet.g2_alt3();
    const h = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentRetexture(true, h, e, i, d);
};
ServerProt.IF_SETCLICKMASK.handler = (packet, size) => {
    const d = packet.g1() == 1;
    const g = packet.g4_alt1();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentClickMask(true, g, d);
};
ServerProt.IF_SETTEXTANTIMACRO.handler = (packet, size) => {
    const g = packet.g4_alt3();
    const d = packet.g1_alt2() == 1;
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentTextAntiMacro(true, g, d);
};
ServerProt.TRIGGER_ONDIALOGABORT.handler = (packet, size) => {
    client.interfaceManager.member9160(0);
};
ServerProt.IF_SETANGLE.handler = (packet, size) => {
    const g = packet.g2_alt1();
    const i = packet.g2();
    const h = packet.g4_alt1();
    const d = packet.g2_alt3();
    client.delayedStateChange.incrementVerifyID();
    client.delayedStateChange.setComponentModelAngles(true, h, g, i, d);
};
