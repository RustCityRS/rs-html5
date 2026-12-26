import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChangeLocationRequest } from '../../../game/runetek5/scene/ChangeLocationRequest';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { SubInterface } from '../../interface/SubInterface';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';
import { SubInterfaceActiveNPC } from '../../interface/SubInterfaceActiveNPC';
import { SubInterfaceActiveObj } from '../../interface/SubInterfaceActiveObj';
import { SubInterfaceActivePlayer } from '../../interface/SubInterfaceActivePlayer';

// 858 obf: bootstrap.cbq.a
let field_4977: {
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        resetInterfaceAnimations: (arg0: number) => void;
        openTopLevelInterface: (arg0: number) => void;
        method_2450: () => boolean;
        method_1925: () => InterfaceList;
        openSubInterface: (arg0: unknown, arg1: boolean) => void;
        method_2210: (arg0: number) => unknown;
        closeSubInterface: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_1684: (arg0: null) => void;
        method_2475: (arg0: { getInterfaceID: () => unknown }, arg1: number) => void;
        method_2476: (arg0: number, arg1: number, arg2: number, arg3: number | undefined, arg4: number | undefined) => void;
        method_2479: (arg0: number) => void;
    };
    // 858 obf: bootstrap._cod
    playerList: unknown;
    // 858 obf: bootstrap._of
    scriptRunner: unknown;
    // 858 obf: bootstrap._od
    npcList: unknown;
    // 858 obf: bootstrap._cmi
    sceneManager: unknown;
    // 858 obf: bootstrap._crn
    objStackManager: unknown;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getSlotID: () => unknown };
    // 858 obf: bootstrap._ib
    configProvider: {
        getConfigType: (
            arg0: number,
            arg1: number
        ) => { get2dAngle: () => unknown[]; get2dOffset: () => unknown[]; getDescription: () => number };
    };
};

// 858 obf: bootstrap.cbq.b
// 858 obf: bootstrap.cbq
export class Interfaces {
    private constructor() {}

    // 858 obf: bootstrap.cbq._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cny
        delayedStateChange: typeof DelayedStateChange;
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            resetInterfaceAnimations: (arg0: number) => void;
            openTopLevelInterface: (arg0: number) => void;
            method_2450: () => boolean;
            method_1925: () => InterfaceList;
            openSubInterface: (arg0: unknown, arg1: boolean) => void;
            method_2210: (arg0: number) => unknown;
            closeSubInterface: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_1684: (arg0: null) => void;
            method_2475: (arg0: { getInterfaceID: () => unknown }, arg1: number) => void;
            method_2476: (arg0: number, arg1: number, arg2: number, arg3: number | undefined, arg4: number | undefined) => void;
            method_2479: (arg0: number) => void;
        };
        // 858 obf: bootstrap._cod
        playerList: unknown;
        // 858 obf: bootstrap._of
        scriptRunner: typeof ScriptRunner;
        // 858 obf: bootstrap._od
        npcList: unknown;
        // 858 obf: bootstrap._cmi
        sceneManager: unknown;
        // 858 obf: bootstrap._crn
        objStackManager: unknown;

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getSlotID: () => unknown };
        // 858 obf: bootstrap._ib
        configProvider: {
            getConfigType: (
                arg0: number,
                arg1: number
            ) => { get2dAngle: () => unknown[]; get2dOffset: () => unknown[]; getDescription: () => number };
        };
    }): void {
        field_4977 = arg0;
    }
}

// 858 obf: bootstrap.bih._fjy._bec
ServerProt.IF_SETPOSITION.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g2s();
    const var3 = arg0.g2s();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.setComponentPosition(true, var1, var3, var2);
};

// 858 obf: bootstrap.bih._fjz._bec
ServerProt.IF_SETSCROLLPOS.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g2_alt1();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.setComponentScrollPos(true, var1, var2);
};

// 858 obf: bootstrap.bih._fkh._bec
ServerProt.IF_OPENTOP.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g1_alt3();
    const var3 = arg0.g2_alt2();
    const var4 = arg0.g4();
    const var5 = arg0.g4_alt2();
    const var6 = arg0.g4_alt2();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.interfaceManager.resetInterfaceAnimations(var3);
    field_4977.interfaceManager.openTopLevelInterface(var3);
};

// 858 obf: bootstrap.bih._fki._bec
ServerProt.IF_OPENSUB.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.g4_alt3();
    const var3 = arg0.g4_alt3();
    const var4 = arg0.g4();
    const var5 = arg0.g4_alt3();
    const var6 = arg0.g2_alt1();
    const var7 = arg0.g4_alt1();
    if (!field_4977.interfaceManager.method_2450()) {
        return true;
    }
    if (field_4977.interfaceManager.method_1925().getInterface(var6, false, undefined) === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    const var8 = SubInterface({
        field_1528: var6,
        layer$1: var3,
        kind: var1,
        field_1894: false
    });
    field_4977.interfaceManager.openSubInterface(var8, false);
};

// 858 obf: bootstrap.bih._fkj._bec
ServerProt.IF_OPENSUB_ACTIVE_PLAYER.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    const var2 = arg0.g4_alt1();
    const var3 = arg0.g2_alt3();
    const var4 = arg0.g1_alt2();
    const var5 = arg0.g4_alt2();
    const var6 = arg0.g4();
    const var7 = arg0.g4_alt2();
    const var8 = arg0.g2_alt1();
    if (!field_4977.interfaceManager.method_2450()) {
        return true;
    }
    if (field_4977.interfaceManager.method_1925().getInterface(var8, false, undefined) === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    const var9 = (
        SubInterfaceActivePlayer as ((arg0: {
            field_1528: number;
            layer$1: number;
            kind: number;
            field_1894: boolean;
            player: number;
            playerList: unknown;
            scriptRunner: unknown;
        }) => SubInterface) &
            typeof SubInterfaceActivePlayer
    )({
        field_1528: var8,
        layer$1: var5,
        kind: var4,
        field_1894: false,
        player: var3,
        playerList: field_4977.playerList,
        scriptRunner: field_4977.scriptRunner
    });
    field_4977.interfaceManager.openSubInterface(var9, false);
};

// 858 obf: bootstrap.bih._fkk._bec
ServerProt.IF_OPENSUB_ACTIVE_NPC.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g1_alt1();
    const var3 = arg0.g4_alt3();
    const var4 = arg0.g4_alt1();
    const var5 = arg0.g2();
    const var6 = arg0.g4_alt3();
    const var7 = arg0.g4();
    const var8 = arg0.g2_alt3();
    if (!field_4977.interfaceManager.method_2450()) {
        return true;
    }
    if (field_4977.interfaceManager.method_1925().getInterface(var8, false, undefined) === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    const var9 = (
        SubInterfaceActiveNPC as ((arg0: {
            field_1528: number;
            layer$1: number;
            kind: number;
            field_1894: boolean;
            npc: number;
            npcList: unknown;
            scriptRunner: unknown;
        }) => SubInterface) &
            typeof SubInterfaceActiveNPC
    )({
        field_1528: var8,
        layer$1: var3,
        kind: var2,
        field_1894: false,
        npc: var5,
        npcList: field_4977.npcList,
        scriptRunner: field_4977.scriptRunner
    });
    field_4977.interfaceManager.openSubInterface(var9, false);
};

// 858 obf: bootstrap.bih._fkl._bec
ServerProt.IF_OPENSUB_ACTIVE_LOC.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g2_alt1();
    const var3 = arg0.g4_alt1();
    const var4 = arg0.g4();
    const var5 = arg0.g4_alt2();
    const var6 = arg0.g1_alt3();
    const var7 = var6 >> 2;
    const var8 = var6 & 3;
    const var9 = arg0.g4();
    const var10 = new CoordGrid(arg0.g4_alt1());
    const var11 = arg0.g1_alt2();
    const var12 = arg0.g4_alt1();
    if (!field_4977.interfaceManager.method_2450()) {
        return true;
    }
    if (field_4977.interfaceManager.method_1925().getInterface(var2, false, undefined) === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    const var13 = new ChangeLocationRequest({
        field_1126: var12,
        level: var10.level,
        tileX$0: var10.x,
        tileZ$0: var10.z,
        angle: var8,
        shape: var7,
        layer$0: LocShape.getLayer(var7)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => SubInterface) & typeof SubInterfaceActiveLoc)({
        field_1528: var2,
        layer$1: var9,
        kind: var11,
        field_1894: false,
        field_2226: var13,
        scriptRunner: field_4977.scriptRunner,
        sceneManager: field_4977.sceneManager
    });
    field_4977.interfaceManager.openSubInterface(var14, false);
};

// 858 obf: bootstrap.bih._fkm._bec
ServerProt.IF_OPENSUB_ACTIVE_OBJ.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1_alt2();
    const var2 = arg0.g2_alt1();
    const var3 = arg0.g4_alt2();
    const var4 = new CoordGrid(arg0.g4_alt2());
    const var5 = arg0.g4();
    const var6 = arg0.g4_alt1();
    const var7 = arg0.g4_alt3();
    const var8 = arg0.g2_alt1();
    const var9 = arg0.g4_alt3();
    if (!field_4977.interfaceManager.method_2450()) {
        return true;
    }
    if (field_4977.interfaceManager.method_1925().getInterface(var2, false, undefined) === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    const var10 = (
        SubInterfaceActiveObj as ((arg0: {
            field_1528: number;
            layer$1: number;
            kind: number;
            field_1894: boolean;
            field_1724: number;
            position: CoordGrid;
            scriptRunner: unknown;
            objStackManager: unknown;
        }) => SubInterface) &
            typeof SubInterfaceActiveObj
    )({
        field_1528: var2,
        layer$1: var5,
        kind: var1,
        field_1894: false,
        field_1724: var8,
        position: var4,
        scriptRunner: field_4977.scriptRunner,
        objStackManager: field_4977.objStackManager
    });
    field_4977.interfaceManager.openSubInterface(var10, false);
};

// 858 obf: bootstrap.bih._fko._bec
ServerProt.IF_CLOSESUB.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_4977.delayedStateChange.incrementVerifyID();
    const var2 = field_4977.interfaceManager.method_2210(var1);
    if (var2 !== undefined) {
        field_4977.interfaceManager.closeSubInterface(var2, true, false);
    }
    field_4977.interfaceManager.method_1684(null);
};

// 858 obf: bootstrap.bih._fkp._bec
ServerProt.IF_MOVESUB.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.incrementVerifyID();
    const var3 = field_4977.interfaceManager.method_2210(var1);
    const var4 = field_4977.interfaceManager.method_2210(var2);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_4977.interfaceManager.closeSubInterface(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_4977.interfaceManager.method_2475(var3 as { getInterfaceID: () => unknown }, var2);
    }
};

// 858 obf: bootstrap.bih._fke._bec
ServerProt.IF_SETEVENTS.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    let var2 = arg0.g2_alt2();
    if (var2 === 65535) {
        var2 = -1;
    }
    let var3 = arg0.g2_alt1();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.g4_alt2();
    const var5 = field_4977.interfaceManager.method_1925().getStaticComponent(var1);
    if (var5 === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.interfaceManager.method_2476(var1, var2, var3, var4, undefined);
};

// 858 obf: bootstrap.bih._fkd._bec
ServerProt.IF_SETTARGETPARAM.handler = (arg0: Packet, arg1) => {
    let var1 = arg0.g2_alt3();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g2_alt1();
    const var3 = arg0.g4_alt2();
    let var4 = arg0.g2_alt1();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_4977.interfaceManager.method_1925().getStaticComponent(var3);
    if (var5 === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.interfaceManager.method_2476(var3, var4, var1, undefined, var2);
};

// 858 obf: bootstrap.bih._fjf._bec
ServerProt.IF_SETTEXT.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.gjstr();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1808(true, var2, var1);
};

// 858 obf: bootstrap.bih._fjv._bec
ServerProt.IF_SETHIDE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g1() === 1;
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1799(true, var1, var2);
};

// 858 obf: bootstrap.bih._fks._bec
ServerProt.IF_SETGRAPHIC.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g4s();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1804(true, var1, var2);
};

// 858 obf: bootstrap.bih._fku._bec
ServerProt.IF_SET_HTTP_IMAGE.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s_alt2();
    const var2 = arg0.g4_alt3();
    const var3 = field_4977.interfaceManager.method_1925().getStaticComponent(var2);
    if (var3 === null) {
        return true;
    }
    field_4977.delayedStateChange.incrementVerifyID();
    (var3 as typeof var3 & { method_1591: (arg0: number) => void }).method_1591(var1);
};

// 858 obf: bootstrap.bih._fjj._bec
ServerProt.IF_SETPLAYERMODEL_OTHER.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2_alt3();
    const var2 = arg0.g4_alt2();
    const var3 = arg0.g4_alt3();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1805(true, var2, ComponentModelType.PLAYER_BODY, var1, var3);
};

// 858 obf: bootstrap.bih._fjk._bec
ServerProt.IF_SETPLAYERMODEL_SELF.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_4977.delayedStateChange.method_1805(true, var1, ComponentModelType.PLAYER_BODY, field_4977.getUserDetails().getSlotID(), 0);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fpw._bec
ServerProt.IF_SETPLAYERMODEL_SNAPSHOT.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.g1_alt2();
    var1 = -var1 - 2;
    const var2 = arg0.g4();
    field_4977.delayedStateChange.method_1805(true, var2, ComponentModelType.PLAYER_BODY, var1, 0);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjm._bec
ServerProt.IF_SETMODEL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt1();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.method_1805(true, var2, ComponentModelType.MODEL, var1, -1);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjn._bec
ServerProt.IF_SETANIM.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.method_1810(true, var2, var1);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjp._bec
ServerProt.IF_SETNPCHEAD.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt1();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.method_1805(true, var2, ComponentModelType.NPC_HEAD, var1, -1);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjq._bec
ServerProt.IF_SETPLAYERHEAD.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_4977.delayedStateChange.method_1805(true, var1, ComponentModelType.PLAYER_HEAD, field_4977.getUserDetails().getSlotID(), 0);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjs._bec
ServerProt.IF_SETPLAYERHEAD_OTHER.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt3();
    const var2 = arg0.g2_alt2();
    const var3 = arg0.g4();
    field_4977.delayedStateChange.method_1805(true, var3, ComponentModelType.PLAYER_HEAD, var2, var1);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fkc._bec
ServerProt.IF_SETPLAYERHEAD_IGNOREWORN.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g2_alt2();
    const var3 = arg0.g2();
    const var4 = arg0.g2_alt2();
    field_4977.delayedStateChange.method_1805(true, var1, ComponentModelType.PLAYER_HEAD_IGNORE_WORN, (var3 << 16) | var2, var4);
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjx._bec
ServerProt.IF_SETOBJECT.handler = (arg0: Packet, arg1) => {
    let var1 = arg0.g2_alt1();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g4_alt2();
    const var3 = arg0.g4_alt2();
    const var4 = field_4977.interfaceManager.method_1925().getStaticComponent(var2);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 858 obf: bootstrap._ldg
              get2dAngle: () => unknown[];

              // 858 obf: bootstrap._ldi
              get2dOffset: () => unknown[];

              // 858 obf: bootstrap._ldf
              getDescription: () => number;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_33: () => number }).method_33() === ComponentType.MODEL) {
        var5 = field_4977.configProvider.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
        if (var5 === null) {
            return true;
        }
    }
    field_4977.delayedStateChange.method_1801(true, var2, var1, var3);
    if (var4 !== null && (var4 as typeof var4 & { method_33: () => number }).method_33() === ComponentType.MODEL) {
        const var6 = var5!.get2dAngle();
        const var7 = var5!.get2dOffset();
        const var8 = var5!.getDescription();
        field_4977.delayedStateChange.method_1802(true, var2, var6[0], var6[1], var8);
        field_4977.delayedStateChange.method_1803(true, var2, var7[0], var7[1], var6[2]);
    }
    field_4977.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fkw._bec
ServerProt.IF_SETTEXTFONT.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g4_alt2();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1809(true, var1, var2);
};

// 858 obf: bootstrap.bih._fjt._bec
ServerProt.IF_SETCOLOUR.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt1();
    const var2 = arg0.g2_alt3();
    const var3 = (var2 >> 10) & 31;
    const var4 = (var2 >> 5) & 31;
    const var5 = var2 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1800(true, var1, var6);
};

// 858 obf: bootstrap.bih._fng._bec
ServerProt.IF_SETRECOL.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt2();
    const var2 = arg0.g2_alt2();
    const var3 = arg0.g1_alt2();
    const var4 = arg0.g2();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1796(true, var1, var3, var2, var4);
};

// 858 obf: bootstrap.bih._fnh._bec
ServerProt.IF_SETRETEX.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2_alt3();
    const var2 = arg0.g1_alt2();
    const var3 = arg0.g2_alt3();
    const var4 = arg0.g4_alt1();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1797(true, var4, var2, var3, var1);
};

// 858 obf: bootstrap.bih._fni._bec
ServerProt.IF_SETCLICKMASK.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1() == 1;
    const var2 = arg0.g4_alt1();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1807(true, var2, var1);
};

// 858 obf: bootstrap.bih._fjh._bec
ServerProt.IF_SETTEXTANTIMACRO.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4_alt3();
    const var2 = arg0.g1_alt2() == 1;
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1806(true, var1, var2);
};

// 858 obf: bootstrap.bih._fic._bec
ServerProt.TRIGGER_ONDIALOGABORT.handler = (arg0, arg1): void => {
    field_4977.interfaceManager.method_2479(0);
};

// 858 obf: bootstrap.bih._fka._bec
ServerProt.IF_SETANGLE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2_alt1();
    const var2 = arg0.g2();
    const var3 = arg0.g4_alt1();
    const var4 = arg0.g2_alt3();
    field_4977.delayedStateChange.incrementVerifyID();
    field_4977.delayedStateChange.method_1802(true, var3, var1, var2, var4);
};
