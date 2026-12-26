import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { MiniMenu } from './MiniMenu';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { MiniMenuAction } from './MiniMenuAction';

// 858 obf: bootstrap.blg.n
let method_3890: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 858 obf: bootstrap._efb
    packet: Packet;
} | null;
// 858 obf: bootstrap.blg.m
let method_3891: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 858 obf: bootstrap.blg.e
let method_3892: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 858 obf: bootstrap.blg.k
let method_3893: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 858 obf: bootstrap.blg.j
let method_3894: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 858 obf: bootstrap.blg.h
let method_3895: (arg0: number) => void;
// 858 obf: bootstrap.blg.a
let method_3896: (
    arg0: { method_1860: () => string },
    arg1: {
        // 858 obf: bootstrap._nta
        field_2115: string;
    }
) => boolean;
// 858 obf: bootstrap.blg.d
let method_3897: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 858 obf: bootstrap.blg.b
let field_4540: {
    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        | { getPlayer: () => { getLevel: () => number; getPosition: (arg0: unknown) => unknown } }
        | { method_1970: () => number }
        | { getSlotID: () => number }
        | { getSlotID: () => unknown };
    // 858 obf: bootstrap._cpg
    console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getWorldConnection: () =>
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void };
    };
    // 858 obf: bootstrap._cox
    field_1995: typeof MinimapOverlay;
    // 858 obf: bootstrap._cny
    delayedStateChange: { method_2538: (arg0: boolean) => void };
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_2461: () => number;
        method_2460: () => number;
        method_2459: () => number;
        method_2213: () => boolean;
        method_2410: () => number;
    };
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._cod
    playerList: {
        method_2101: (
            arg0: (
                arg0: { method_1860: () => unknown },
                arg1: {
                    // 858 obf: bootstrap._nta
                    field_2115: string;
                }
            ) => boolean,
            arg1: { field_2115: unknown }
        ) => { getSlotID: () => number } | { getSlotID: () => unknown };
        getPlayer: (arg0: number) => { getPosition: (arg0: Float32Array) => void };
    };
    // 858 obf: bootstrap._of
    scriptRunner: { method_2514: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 858 obf: bootstrap.blg.i
const field_4541 = new Float32Array(3);

// 858 obf: bootstrap.pq._njy._bcc
MiniMenuAction.WALK.execute = (arg0): void => {
    const var1 = (
        field_4540.getUserDetails() as (
            | { getPlayer: () => { getLevel: () => unknown; getPosition: (arg0: unknown) => unknown } }
            | { method_1970: () => number }
            | { getSlotID: () => number }
            | { getSlotID: () => unknown }
        ) & { getPlayer: () => unknown }
    ).getPlayer();
    if (var1 !== undefined) {
        if ((field_4540.getUserDetails() as (| { getPlayer: () => { getLevel: () => unknown; getPosition: (arg0: unknown) => unknown } } | { method_1970: () => number } | { getSlotID: () => number } | { getSlotID: () => unknown }) & { method_1970: () => number }).method_1970() > 0 && Keyboard.isLeftControlDown() && Keyboard.method_660()) {
            field_4540.console.method_2428(
                (var1 as typeof var1 & { getLevel: () => unknown }).getLevel(),
                arg0.method_2539(),
                arg0.method_2543()
            );
        } else {
            const var2 = method_3890(arg0.method_2539(), arg0.method_2543(), arg0.method_2540());
            if (arg0.method_2540() === 1) {
                var2!.packet.p1(-1);
                var2!.packet.p1(-1);
                var2!.packet.p2(0);
                var2!.packet.p1(57);
                var2!.packet.p1(0);
                var2!.packet.p1(0);
                var2!.packet.p1(89);
                (var1 as typeof var1 & { getPosition: (arg0: Float32Array<ArrayBuffer>) => void }).getPosition(field_4541);
                var2!.packet.p2(field_4541[0]);
                var2!.packet.p2(field_4541[1]);
                var2!.packet.p1(63);
            }
            (
                field_4540.connectionManager.getWorldConnection() as (
                    | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
                    | { createGameMessage: (arg0: unknown) => unknown }
                    | { createGameMessage: (arg0: unknown) => { packet: unknown } }
                    | { sendClientMessage: (arg0: { packet: unknown }) => void }
                ) & {
                    sendClientMessage: (
                        arg0: {
                            // 858 obf: bootstrap._efb
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).sendClientMessage(var2);
        }
    }
};

// 858 obf: bootstrap.blg.n
method_3890 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 858 obf: bootstrap._efb
        packet: Packet;
    } | null = null;
    const var2 = field_4540.connectionManager.getWorldConnection();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                createGameMessage: (arg0: { protID: number; protSize: number }) => {
                    // 858 obf: bootstrap._efb
                    packet: Packet;
                } | null;
            }
        ).createGameMessage(ClientProt.MOVE_GAMECLICK);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                createGameMessage: (arg0: { protID: number; protSize: number }) => {
                    // 858 obf: bootstrap._efb
                    packet: Packet;
                } | null;
            }
        ).createGameMessage(ClientProt.MOVE_MINIMAPCLICK);
    }

    var1!.packet.p2_alt3(arg1);
    var1!.packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
    var1!.packet.p2_alt2(arg0);
    field_4540.field_1995.method_2537(arg0 * MapConstants.FINE_PER_TILE, arg1 * MapConstants.FINE_PER_TILE, false);
    field_4540.delayedStateChange.method_2538(false);
    return var1;
};

// 858 obf: bootstrap.pq._chl._bcc
MiniMenuAction.OP_LOC1.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC1, arg0);
};

// 858 obf: bootstrap.pq._chn._bcc
MiniMenuAction.OP_LOC2.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC2, arg0);
};

// 858 obf: bootstrap.pq._cho._bcc
MiniMenuAction.OP_LOC3.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC3, arg0);
};

// 858 obf: bootstrap.pq._chq._bcc
MiniMenuAction.OP_LOC4.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC4, arg0);
};

// 858 obf: bootstrap.pq._chs._bcc
MiniMenuAction.OP_LOC5.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC5, arg0);
};

// 858 obf: bootstrap.pq._chu._bcc
MiniMenuAction.OP_LOC6.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOC6, arg0);
};

// 858 obf: bootstrap.pq._njs._bcc
MiniMenuAction.TGT_LOC.execute = (arg0: MiniMenuEntry): void => {
    method_3891(ClientProt.OPLOCT, arg0);
};

// 858 obf: bootstrap.blg.m
method_3891 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_4540.connectionManager.getWorldConnection();
    const var2 = (var1 as typeof var1 & { createGameMessage: (arg0: unknown) => unknown }).createGameMessage(arg0);
    if (arg0 === ClientProt.OPLOCT) {
        (var2 as { packet: { p2_alt1: (arg0: number) => void } }).packet.p2_alt1(field_4540.interfaceManager.method_2461());
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg1.method_2543());
        (var2 as { packet: { p4: (arg0: number) => void } }).packet.p4(arg1.method_2540());
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg1.method_2539());
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(field_4540.interfaceManager.method_2460());
        (var2 as { packet: { p4_alt1: (arg0: number) => void } }).packet.p4_alt1(field_4540.interfaceManager.method_2459());
        (var2 as { packet: { p1_alt3: (arg0: number) => void } }).packet.p1_alt3(Keyboard.isLeftControlDown() ? 1 : 0);
    } else {
        (var2 as { packet: { p1: (arg0: number) => void } }).packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(arg1.method_2539());
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(arg1.method_2543());
        (var2 as { packet: { p4_alt1: (arg0: number) => void } }).packet.p4_alt1(arg1.method_2540());
    }
    (
        field_4540.connectionManager.getWorldConnection() as (
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void }
        ) & { sendClientMessage: (arg0: unknown) => void }
    ).sendClientMessage(var2);
    field_4540.field_1995.method_2537(
        arg1.method_2539() * MapConstants.FINE_PER_TILE,
        arg1.method_2543() * MapConstants.FINE_PER_TILE,
        false
    );
    field_4540.delayedStateChange.method_2538(false);
};
// 858 obf: bootstrap.pq._chb._bcc
MiniMenuAction.OP_NPC1.execute = MiniMenuAction.OP_NPC1_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC1, arg0);
};
// 858 obf: bootstrap.pq._chc._bcc
MiniMenuAction.OP_NPC2.execute = MiniMenuAction.OP_NPC2_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC2, arg0);
};
// 858 obf: bootstrap.pq._che._bcc
MiniMenuAction.OP_NPC3.execute = MiniMenuAction.OP_NPC3_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC3, arg0);
};
// 858 obf: bootstrap.pq._chg._bcc
MiniMenuAction.OP_NPC4.execute = MiniMenuAction.OP_NPC4_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC4, arg0);
};
// 858 obf: bootstrap.pq._chh._bcc
MiniMenuAction.OP_NPC5.execute = MiniMenuAction.OP_NPC5_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC5, arg0);
};
// 858 obf: bootstrap.pq._chj._bcc
MiniMenuAction.OP_NPC6.execute = MiniMenuAction.OP_NPC6_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPC6, arg0);
};

// 858 obf: bootstrap.pq._njt._bcc
MiniMenuAction.TGT_NPC.execute = (arg0: MiniMenuEntry): void => {
    method_3892(ClientProt.OPNPCT, arg0);
};

// 858 obf: bootstrap.blg.e
method_3892 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_4540.connectionManager.getWorldConnection();
    const var2 = (var1 as typeof var1 & { createGameMessage: (arg0: unknown) => unknown }).createGameMessage(arg0);
    if (arg0 === ClientProt.OPNPCT) {
        (var2 as { packet: { p1: (arg0: number) => void } }).packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
        (var2 as { packet: { p2: (arg0: number) => void } }).packet.p2(field_4540.interfaceManager.method_2460());
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(field_4540.interfaceManager.method_2461());
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(arg1.method_2540());
        (var2 as { packet: { p4: (arg0: number) => void } }).packet.p4(field_4540.interfaceManager.method_2459());
    } else {
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg1.method_2540());
        (var2 as { packet: { p1: (arg0: number) => void } }).packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
    }
    (
        field_4540.connectionManager.getWorldConnection() as (
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void }
        ) & { sendClientMessage: (arg0: unknown) => void }
    ).sendClientMessage(var2);
    field_4540.field_1995.method_2537(
        arg1.method_2539() * MapConstants.FINE_PER_TILE,
        arg1.method_2543() * MapConstants.FINE_PER_TILE,
        false
    );
    field_4540.delayedStateChange.method_2538(false);
};

// 858 obf: bootstrap.pq._chw._bcc
MiniMenuAction.OP_OBJ1.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ1, arg0);
};

// 858 obf: bootstrap.pq._chx._bcc
MiniMenuAction.OP_OBJ2.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ2, arg0);
};

// 858 obf: bootstrap.pq._chy._bcc
MiniMenuAction.OP_OBJ3.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ3, arg0);
};

// 858 obf: bootstrap.pq._chz._bcc
MiniMenuAction.OP_OBJ4.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ4, arg0);
};

// 858 obf: bootstrap.pq._cib._bcc
MiniMenuAction.OP_OBJ5.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ5, arg0);
};

// 858 obf: bootstrap.pq._cic._bcc
MiniMenuAction.OP_OBJ6.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJ6, arg0);
};

// 858 obf: bootstrap.pq._njx._bcc
MiniMenuAction.TGT_OBJ.execute = (arg0: MiniMenuEntry): void => {
    method_3893(ClientProt.OPOBJT, arg0);
};

// 858 obf: bootstrap.blg.k
method_3893 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_4540.connectionManager.getWorldConnection();
    const var2 = (var1 as typeof var1 & { createGameMessage: (arg0: unknown) => unknown }).createGameMessage(arg0);
    if (arg0 === ClientProt.OPOBJT) {
        (var2 as { packet: { p2_alt3: (arg0: number) => void } }).packet.p2_alt3(arg1.method_2540());
        (var2 as { packet: { p1_alt1: (arg0: number) => void } }).packet.p1_alt1(
            (field_4540.miniMenu.isOpen() ? 2 : 0) | (Keyboard.isLeftControlDown() ? 1 : 0)
        );
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(field_4540.interfaceManager.method_2461());
        (var2 as { packet: { p4_alt1: (arg0: number) => void } }).packet.p4_alt1(field_4540.interfaceManager.method_2459());
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(field_4540.interfaceManager.method_2460());
        (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg1.method_2543());
        (var2 as { packet: { p2_alt1: (arg0: number) => void } }).packet.p2_alt1(arg1.method_2539());
    } else {
        (var2 as { packet: { p2: (arg0: number) => void } }).packet.p2(arg1.method_2543());
        (var2 as { packet: { p1_alt1: (arg0: number) => void } }).packet.p1_alt1(
            (field_4540.miniMenu.isOpen() ? 2 : 0) | (Keyboard.isLeftControlDown() ? 1 : 0)
        );
        (var2 as { packet: { p2_alt1: (arg0: number) => void } }).packet.p2_alt1(arg1.method_2540());
        (var2 as { packet: { p2_alt1: (arg0: number) => void } }).packet.p2_alt1(arg1.method_2539());
    }
    (
        field_4540.connectionManager.getWorldConnection() as (
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void }
        ) & { sendClientMessage: (arg0: unknown) => void }
    ).sendClientMessage(var2);
    field_4540.field_1995.method_2537(
        arg1.method_2539() * MapConstants.FINE_PER_TILE,
        arg1.method_2543() * MapConstants.FINE_PER_TILE,
        false
    );
    field_4540.delayedStateChange.method_2538(false);
};

// 858 obf: bootstrap.pq._nkd._bcc
MiniMenuAction.OP_PLAYER1.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER1, arg0);
};

// 858 obf: bootstrap.pq._nkf._bcc
MiniMenuAction.OP_PLAYER2.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER2, arg0);
};

// 858 obf: bootstrap.pq._nkh._bcc
MiniMenuAction.OP_PLAYER3.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER3, arg0);
};

// 858 obf: bootstrap.pq._nki._bcc
MiniMenuAction.OP_PLAYER4.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER4, arg0);
};

// 858 obf: bootstrap.pq._nkj._bcc
MiniMenuAction.OP_PLAYER5.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER5, arg0);
};

// 858 obf: bootstrap.pq._nkk._bcc
MiniMenuAction.OP_PLAYER6.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER6, arg0);
};

// 858 obf: bootstrap.pq._nkl._bcc
MiniMenuAction.OP_PLAYER7.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER7, arg0);
};

// 858 obf: bootstrap.pq._nkn._bcc
MiniMenuAction.OP_PLAYER8.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER8, arg0);
};

// 858 obf: bootstrap.pq._nko._bcc
MiniMenuAction.OP_PLAYER9.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER9, arg0);
};

// 858 obf: bootstrap.pq._nkp._bcc
MiniMenuAction.OP_PLAYER10.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER10, arg0);
};

// 858 obf: bootstrap.pq._nln._bcc
MiniMenuAction.OP_PLAYER1_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER1, arg0);
};

// 858 obf: bootstrap.pq._nlp._bcc
MiniMenuAction.OP_PLAYER2_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER2, arg0);
};

// 858 obf: bootstrap.pq._nlr._bcc
MiniMenuAction.OP_PLAYER3_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER3, arg0);
};

// 858 obf: bootstrap.pq._nlt._bcc
MiniMenuAction.OP_PLAYER4_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER4, arg0);
};

// 858 obf: bootstrap.pq._nlu._bcc
MiniMenuAction.OP_PLAYER5_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER5, arg0);
};

// 858 obf: bootstrap.pq._nlv._bcc
MiniMenuAction.OP_PLAYER6_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER6, arg0);
};

// 858 obf: bootstrap.pq._nlw._bcc
MiniMenuAction.OP_PLAYER7_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER7, arg0);
};

// 858 obf: bootstrap.pq._nly._bcc
MiniMenuAction.OP_PLAYER8_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER8, arg0);
};

// 858 obf: bootstrap.pq._nlz._bcc
MiniMenuAction.OP_PLAYER9_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER9, arg0);
};

// 858 obf: bootstrap.pq._nmb._bcc
MiniMenuAction.OP_PLAYER10_LOWPRIORITY.execute = (arg0: MiniMenuEntry): void => {
    method_3894(ClientProt.OPPLAYER10, arg0);
};

// 858 obf: bootstrap.blg.j
method_3894 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_4540.connectionManager.getWorldConnection();
    const var2 = (var1 as typeof var1 & { createGameMessage: (arg0: unknown) => unknown }).createGameMessage(arg0);
    (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg1.method_2540());
    (var2 as { packet: { p1: (arg0: number) => void } }).packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
    (
        field_4540.connectionManager.getWorldConnection() as (
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void }
        ) & { sendClientMessage: (arg0: unknown) => void }
    ).sendClientMessage(var2);
};

// 858 obf: bootstrap.pq._nju._bcc
MiniMenuAction.TGT_PLAYER.execute = (arg0: MiniMenuEntry): void => {
    method_3895(arg0.method_2540());
};

// 858 obf: bootstrap.pq._njw._bcc
MiniMenuAction.TGT_SELF.execute = (arg0?: unknown): void => {
    (method_3895 as ((arg0: unknown) => void) & typeof method_3895)(
        (
            field_4540.getUserDetails() as (
                | { getPlayer: () => { getLevel: () => unknown; getPosition: (arg0: unknown) => unknown } }
                | { method_1970: () => number }
                | { getSlotID: () => number }
                | { getSlotID: () => unknown }
            ) & { getSlotID: () => number }
        ).getSlotID()
    );
};

// 858 obf: bootstrap.blg.h
method_3895 = (arg0: number): void => {
    const var1 = field_4540.connectionManager.getWorldConnection();
    const var2 = (var1 as typeof var1 & { createGameMessage: (arg0: { protID: number; protSize: number }) => unknown }).createGameMessage(
        ClientProt.OPPLAYERT
    );
    (var2 as { packet: { p2: (arg0: number) => void } }).packet.p2(field_4540.interfaceManager.method_2461());
    (var2 as { packet: { p1_alt1: (arg0: number) => void } }).packet.p1_alt1(Keyboard.isLeftControlDown() ? 1 : 0);
    (var2 as { packet: { p4_alt1: (arg0: number) => void } }).packet.p4_alt1(field_4540.interfaceManager.method_2459());
    (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(field_4540.interfaceManager.method_2460());
    (var2 as { packet: { p2_alt2: (arg0: number) => void } }).packet.p2_alt2(arg0);
    (
        field_4540.connectionManager.getWorldConnection() as (
            | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
            | { createGameMessage: (arg0: unknown) => unknown }
            | { createGameMessage: (arg0: unknown) => { packet: unknown } }
            | { sendClientMessage: (arg0: { packet: unknown }) => void }
        ) & { sendClientMessage: (arg0: unknown) => void }
    ).sendClientMessage(var2);
    if ((field_4540.getUserDetails() as (| { getPlayer: () => { getLevel: () => unknown; getPosition: (arg0: unknown) => unknown } } | { method_1970: () => number } | { getSlotID: () => number } | { getSlotID: () => unknown }) & { getSlotID: () => number }).getSlotID() !== arg0) {
        const var3 = field_4540.playerList.getPlayer(arg0);
        var3.getPosition(field_4541);
        field_4540.field_1995.method_2537(field_4541[0], field_4541[2], false);
        field_4540.delayedStateChange.method_2538(false);
    }
};

// 858 obf: bootstrap.blg.g
// 858 obf: bootstrap.blg
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 858 obf: bootstrap.blg._bf
    // 858 obf: bootstrap.blg.c
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () =>
            | { getPlayer: () => { getLevel: () => number; getPosition: (arg0: unknown) => unknown } }
            | { method_1970: () => number }
            | { getSlotID: () => number }
            | { getSlotID: () => unknown };
        // 858 obf: bootstrap._cpg
        console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getWorldConnection: () =>
                | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
                | { createGameMessage: (arg0: unknown) => unknown }
                | { createGameMessage: (arg0: unknown) => { packet: unknown } }
                | { sendClientMessage: (arg0: { packet: unknown }) => void };
        };
        // 858 obf: bootstrap._cox
        field_1995: typeof MinimapOverlay;
        // 858 obf: bootstrap._cny
        delayedStateChange: { method_2538: (arg0: boolean) => void };
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            method_2461: () => number;
            method_2460: () => number;
            method_2459: () => number;
            method_2213: () => boolean;
            method_2410: () => number;
        };
        // 858 obf: bootstrap._cof
        miniMenu: typeof MiniMenu;
        // 858 obf: bootstrap._cod
        playerList: {
            method_2101: (
                arg0: (
                    arg0: { method_1860: () => unknown },
                    arg1: {
                        // 858 obf: bootstrap._nta
                        field_2115: string;
                    }
                ) => boolean,
                arg1: { field_2115: unknown }
            ) => { getSlotID: () => number } | { getSlotID: () => unknown };
            getPlayer: (arg0: number) => { getPosition: (arg0: Float32Array) => void };
        };
        // 858 obf: bootstrap._of
        scriptRunner: { method_2514: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_4540 = arg0;
    }

    // 858 obf: bootstrap.blg._nsw
    static readonly createMoveMessage: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 858 obf: bootstrap._efb
        packet: Packet;
    } | null = method_3890;

    // 858 obf: bootstrap.blg._nsy
    static method_2541(arg0: number, arg1: string): void {
        const var1 = field_4540.playerList.method_2101(
            method_3896 as (
                arg0: { method_1860: () => unknown },
                arg1: {
                    // 858 obf: bootstrap._nta
                    field_2115: string;
                }
            ) => boolean,
            { field_2115: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.OPPLAYER1;
            } else if (arg0 === 2) {
                var2 = ClientProt.OPPLAYER2;
            } else if (arg0 === 3) {
                var2 = ClientProt.OPPLAYER3;
            } else if (arg0 === 4) {
                var2 = ClientProt.OPPLAYER4;
            } else if (arg0 === 5) {
                var2 = ClientProt.OPPLAYER5;
            } else if (arg0 === 6) {
                var2 = ClientProt.OPPLAYER6;
            } else if (arg0 === 7) {
                var2 = ClientProt.OPPLAYER7;
            } else if (arg0 === 8) {
                var2 = ClientProt.OPPLAYER8;
            } else if (arg0 === 9) {
                var2 = ClientProt.OPPLAYER9;
            } else if (arg0 === 10) {
                var2 = ClientProt.OPPLAYER10;
            } else {
                throw new Error('1438 ');
            }
            const var3 = field_4540.connectionManager.getWorldConnection();
            const var4 = (var3 as typeof var3 & { createGameMessage: (arg0: unknown) => unknown }).createGameMessage(var2);
            (var4 as { packet: { p2_alt2: (arg0: unknown) => void } }).packet.p2_alt2(var1.getSlotID());
            (var4 as { packet: { p1: (arg0: number) => void } }).packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
            (
                field_4540.connectionManager.getWorldConnection() as (
                    | { sendClientMessage: (arg0: { packet: unknown } | null) => void }
                    | { createGameMessage: (arg0: unknown) => unknown }
                    | { createGameMessage: (arg0: unknown) => { packet: unknown } }
                    | { sendClientMessage: (arg0: { packet: unknown }) => void }
                ) & { sendClientMessage: (arg0: unknown) => void }
            ).sendClientMessage(var4);
        }
    }

    // 858 obf: bootstrap.blg._ntr
    static method_2542(arg0: string): undefined {
        if (!field_4540.interfaceManager.method_2213() || (field_4540.interfaceManager.method_2410() & (TargetMask.PLAYER | TargetMask.SELF)) === 0) {
            return;
        }
        const var1 = field_4540.playerList.method_2101(
            method_3896 as (
                arg0: { method_1860: () => unknown },
                arg1: {
                    // 858 obf: bootstrap._nta
                    field_2115: string;
                }
            ) => boolean,
            { field_2115: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_4540.getUserDetails() as (| { getPlayer: () => { getLevel: () => unknown; getPosition: (arg0: unknown) => unknown } } | { method_1970: () => number } | { getSlotID: () => number } | { getSlotID: () => unknown }) & { getSlotID: () => unknown }).getSlotID() === var1.getSlotID()) {
            if ((field_4540.interfaceManager.method_2410() & TargetMask.SELF) === 0) {
                return;
            }
        } else if ((field_4540.interfaceManager.method_2410() & TargetMask.PLAYER) === 0) {
            return;
        }

        method_3895(var1.getSlotID() as number);
    }
}

// 858 obf: bootstrap.blg.a
method_3896 = (arg0, arg1): boolean => {
    if (arg1.field_2115 === undefined) {
        throw new Error('1439 ');
    }
    const var1 = arg0.method_1860();
    return var1 !== undefined && arg1.field_2115 !== undefined && var1.toLowerCase() === arg1.field_2115.toLowerCase();
};

// 858 obf: bootstrap.pq._nkz._bcc
MiniMenuAction.OP_MAPELEMENT1.execute = (arg0): void => {
    method_3897(ClientTriggerType.OPWORLDMAPELEMENT1, arg0);
};

// 858 obf: bootstrap.pq._nla._bcc
MiniMenuAction.OP_MAPELEMENT2.execute = (arg0): void => {
    method_3897(ClientTriggerType.OPWORLDMAPELEMENT2, arg0);
};

// 858 obf: bootstrap.pq._nlb._bcc
MiniMenuAction.OP_MAPELEMENT3.execute = (arg0): void => {
    method_3897(ClientTriggerType.OPWORLDMAPELEMENT3, arg0);
};

// 858 obf: bootstrap.pq._nlc._bcc
MiniMenuAction.OP_MAPELEMENT4.execute = (arg0): void => {
    method_3897(ClientTriggerType.OPWORLDMAPELEMENT4, arg0);
};

// 858 obf: bootstrap.pq._nle._bcc
MiniMenuAction.OP_MAPELEMENT5.execute = (arg0): void => {
    method_3897(ClientTriggerType.OPWORLDMAPELEMENT5, arg0);
};

// 858 obf: bootstrap.blg.d
method_3897 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_2539();
    field_4540.scriptRunner.method_2514(arg0, arg1.method_2540(), var1);
};
