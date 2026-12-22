// 858 bootstrap.blg (module 621)
import { MiniMenuAction } from './MiniMenuAction';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
export class MiniMenuActionsThreeDView {
    declare static init: typeof c;
    declare static createMoveMessage: typeof createMoveMessage;
    static member9418(u, q) {
        const r = client.playerList.member8333(a, {
            member9419: q
        });
        if (r !== null) {
            var s;
            switch (u) {
                case 1:
                    s = ClientProt.OPPLAYER1;
                    break;
                case 2:
                    s = ClientProt.OPPLAYER2;
                    break;
                case 3:
                    s = ClientProt.OPPLAYER3;
                    break;
                case 4:
                    s = ClientProt.OPPLAYER4;
                    break;
                case 5:
                    s = ClientProt.OPPLAYER5;
                    break;
                case 6:
                    s = ClientProt.OPPLAYER6;
                    break;
                case 7:
                    s = ClientProt.OPPLAYER7;
                    break;
                case 8:
                    s = ClientProt.OPPLAYER8;
                    break;
                case 9:
                    s = ClientProt.OPPLAYER9;
                    break;
                case 10:
                    s = ClientProt.OPPLAYER10;
                    break;
                default:
                    throw new Error('1438 ');
            }
            const worldConnection = client.connectionManager.getWorldConnection();
            const o = worldConnection.createGameMessage(s);
            o.packet.p2_alt2(r.getSlotID());
            o.packet.p1_alt2(0);
            client.connectionManager.getWorldConnection().sendClientMessage(o);
        }
    }
    static member9420(o) {
        if (!client.interfaceManager.member8734() || (client.interfaceManager.member9063() & (TargetMask.PLAYER | TargetMask.SELF)) === 0) {
            return;
        }
        const q = client.playerList.member8333(a, {
            member9419: o
        });
        if (q === null) {
            return;
        }
        if (client.getUserDetails().getSlotID() === q.getSlotID()) {
            if ((client.interfaceManager.member9063() & TargetMask.SELF) === 0) {
                return;
            }
        } else if ((client.interfaceManager.member9063() & TargetMask.PLAYER) === 0) {
            return;
        }
        h(q.getSlotID());
    }
}
var client;
const i = new Float32Array(3);
const c = function (o) {
    client = o;
};
MiniMenuActionsThreeDView.init = c;
MiniMenuAction.WALK.execute = function (q) {
    const player = client.getUserDetails().getPlayer();
    if (player !== undefined) {
        if (client.getUserDetails().member7909() > 0 && Keyboard.isLeftControlDown() && Keyboard.member3104()) {
            client.console.member9103(player.getLevel(), q.member9412(), q.member9413());
        } else {
            const o = createMoveMessage(q.member9412(), q.member9413(), q.member9414());
            if (q.member9414() === 1) {
                o.packet.p1(-1);
                o.packet.p1(-1);
                o.packet.p2(0);
                o.packet.p1(57);
                o.packet.p1(0);
                o.packet.p1(0);
                o.packet.p1(89);
                player.getPosition(i);
                o.packet.p2(i[0]);
                o.packet.p2(i[1]);
                o.packet.p1(63);
            }
            client.connectionManager.getWorldConnection().sendClientMessage(o);
        }
    }
};
var createMoveMessage = function (o, t, s) {
    let q = null;
    const connection = client.connectionManager.getWorldConnection();
    if (s === 0) {
        q = connection.createGameMessage(ClientProt.MOVE_GAMECLICK);
    } else if (s === 1) {
        q = connection.createGameMessage(ClientProt.MOVE_MINIMAPCLICK);
    }
    q.packet.p2(o);
    q.packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
    q.packet.p2_alt1(t);
    client.minimapOverlay.member9415(o * MapConstants.FINE_PER_TILE, t * MapConstants.FINE_PER_TILE, false);
    client.delayedStateChange.member9416(false);
    return q;
};
MiniMenuActionsThreeDView.createMoveMessage = createMoveMessage;
MiniMenuAction.OP_LOC1.execute = function (o) {
    m(ClientProt.OPLOC1, o);
};
MiniMenuAction.OP_LOC2.execute = function (o) {
    m(ClientProt.OPLOC2, o);
};
MiniMenuAction.OP_LOC3.execute = function (o) {
    m(ClientProt.OPLOC3, o);
};
MiniMenuAction.OP_LOC4.execute = function (o) {
    m(ClientProt.OPLOC4, o);
};
MiniMenuAction.OP_LOC5.execute = function (o) {
    m(ClientProt.OPLOC5, o);
};
MiniMenuAction.OP_LOC6.execute = function (o) {
    m(ClientProt.OPLOC6, o);
};
MiniMenuAction.TGT_LOC.execute = function (o) {
    m(ClientProt.OPLOCT, o);
};
var m = function (r, q) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const o = worldConnection.createGameMessage(r);
    if (r === ClientProt.OPLOCT) {
        o.packet.p4(q.member9414());
        o.packet.p2_alt2(client.interfaceManager.member9132());
        o.packet.p2_alt1(client.interfaceManager.member9131());
        o.packet.p2_alt2(q.member9413());
        o.packet.p4(client.interfaceManager.member9130());
        o.packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
        o.packet.p2_alt1(q.member9412());
    } else {
        o.packet.p2_alt3(q.member9412());
        o.packet.p2(q.member9413());
        o.packet.p4_alt3(q.member9414());
        o.packet.p1_alt2(Keyboard.isLeftControlDown() ? 1 : 0);
    }
    client.connectionManager.getWorldConnection().sendClientMessage(o);
    client.minimapOverlay.member9415(q.member9412() * MapConstants.FINE_PER_TILE, q.member9413() * MapConstants.FINE_PER_TILE, false);
    client.delayedStateChange.member9416(false);
};
MiniMenuAction.OP_NPC1.execute = MiniMenuAction.OP_NPC1_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC1, o);
};
MiniMenuAction.OP_NPC2.execute = MiniMenuAction.OP_NPC2_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC2, o);
};
MiniMenuAction.OP_NPC3.execute = MiniMenuAction.OP_NPC3_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC3, o);
};
MiniMenuAction.OP_NPC4.execute = MiniMenuAction.OP_NPC4_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC4, o);
};
MiniMenuAction.OP_NPC5.execute = MiniMenuAction.OP_NPC5_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC5, o);
};
MiniMenuAction.OP_NPC6.execute = MiniMenuAction.OP_NPC6_LOWPRIORITY.execute = function (o) {
    e(ClientProt.OPNPC6, o);
};
MiniMenuAction.TGT_NPC.execute = function (o) {
    e(ClientProt.OPNPCT, o);
};
var e = function (r, q) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const o = worldConnection.createGameMessage(r);
    if (r === ClientProt.OPNPCT) {
        o.packet.p4_alt2(client.interfaceManager.member9130());
        o.packet.p2(client.interfaceManager.member9131());
        o.packet.p1_alt3(Keyboard.isLeftControlDown() ? 1 : 0);
        o.packet.p2_alt3(client.interfaceManager.member9132());
        o.packet.p2_alt2(q.member9414());
    } else {
        o.packet.p2_alt3(q.member9414());
        o.packet.p1(Keyboard.isLeftControlDown() ? 1 : 0);
    }
    client.connectionManager.getWorldConnection().sendClientMessage(o);
    client.minimapOverlay.member9415(q.member9412() * MapConstants.FINE_PER_TILE, q.member9413() * MapConstants.FINE_PER_TILE, false);
    client.delayedStateChange.member9416(false);
};
MiniMenuAction.OP_OBJ1.execute = function (o) {
    k(ClientProt.OPOBJ1, o);
};
MiniMenuAction.OP_OBJ2.execute = function (o) {
    k(ClientProt.OPOBJ2, o);
};
MiniMenuAction.OP_OBJ3.execute = function (o) {
    k(ClientProt.OPOBJ3, o);
};
MiniMenuAction.OP_OBJ4.execute = function (o) {
    k(ClientProt.OPOBJ4, o);
};
MiniMenuAction.OP_OBJ5.execute = function (o) {
    k(ClientProt.OPOBJ5, o);
};
MiniMenuAction.OP_OBJ6.execute = function (o) {
    k(ClientProt.OPOBJ6, o);
};
MiniMenuAction.TGT_OBJ.execute = function (o) {
    k(ClientProt.OPOBJT, o);
};
var k = function (r, q) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const o = worldConnection.createGameMessage(r);
    if (r === ClientProt.OPOBJT) {
        o.packet.p1_alt2(Keyboard.isLeftControlDown() ? 1 : 0);
        o.packet.p2_alt1(q.member9412());
        o.packet.p2_alt3(client.interfaceManager.member9131());
        o.packet.p2_alt3(client.interfaceManager.member9132());
        o.packet.p4_alt2(client.interfaceManager.member9130());
        o.packet.p2_alt2(q.member9413());
        o.packet.p2_alt2(q.member9414());
    } else {
        o.packet.p1_alt1((client.miniMenu.isOpen() ? 2 : 0) | (Keyboard.isLeftControlDown() ? 1 : 0));
        o.packet.p2_alt3(q.member9413());
        o.packet.p2_alt1(q.member9414());
        o.packet.p2_alt3(q.member9412());
    }
    client.connectionManager.getWorldConnection().sendClientMessage(o);
    client.minimapOverlay.member9415(q.member9412() * MapConstants.FINE_PER_TILE, q.member9413() * MapConstants.FINE_PER_TILE, false);
    client.delayedStateChange.member9416(false);
};
MiniMenuAction.OP_PLAYER1.execute = function (o) {
    j(ClientProt.OPPLAYER1, o);
};
MiniMenuAction.OP_PLAYER2.execute = function (o) {
    j(ClientProt.OPPLAYER2, o);
};
MiniMenuAction.OP_PLAYER3.execute = function (o) {
    j(ClientProt.OPPLAYER3, o);
};
MiniMenuAction.OP_PLAYER4.execute = function (o) {
    j(ClientProt.OPPLAYER4, o);
};
MiniMenuAction.OP_PLAYER5.execute = function (o) {
    j(ClientProt.OPPLAYER5, o);
};
MiniMenuAction.OP_PLAYER6.execute = function (o) {
    j(ClientProt.OPPLAYER6, o);
};
MiniMenuAction.OP_PLAYER7.execute = function (o) {
    j(ClientProt.OPPLAYER7, o);
};
MiniMenuAction.OP_PLAYER8.execute = function (o) {
    j(ClientProt.OPPLAYER8, o);
};
MiniMenuAction.OP_PLAYER9.execute = function (o) {
    j(ClientProt.OPPLAYER9, o);
};
MiniMenuAction.OP_PLAYER10.execute = function (o) {
    j(ClientProt.OPPLAYER10, o);
};
MiniMenuAction.OP_PLAYER1_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER1, o);
};
MiniMenuAction.OP_PLAYER2_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER2, o);
};
MiniMenuAction.OP_PLAYER3_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER3, o);
};
MiniMenuAction.OP_PLAYER4_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER4, o);
};
MiniMenuAction.OP_PLAYER5_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER5, o);
};
MiniMenuAction.OP_PLAYER6_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER6, o);
};
MiniMenuAction.OP_PLAYER7_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER7, o);
};
MiniMenuAction.OP_PLAYER8_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER8, o);
};
MiniMenuAction.OP_PLAYER9_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER9, o);
};
MiniMenuAction.OP_PLAYER10_LOWPRIORITY.execute = function (o) {
    j(ClientProt.OPPLAYER10, o);
};
var j = function (r, q) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const o = worldConnection.createGameMessage(r);
    o.packet.p2_alt2(q.member9414());
    o.packet.p1_alt2(Keyboard.isLeftControlDown() ? 1 : 0);
    client.connectionManager.getWorldConnection().sendClientMessage(o);
};
MiniMenuAction.TGT_PLAYER.execute = function (o) {
    h(o.member9414());
};
MiniMenuAction.TGT_SELF.execute = function (o) {
    h(client.getUserDetails().getSlotID());
};
var h = function (o) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const q = worldConnection.createGameMessage(ClientProt.OPPLAYERT);
    q.packet.p2_alt3(client.interfaceManager.member9132());
    q.packet.p1_alt3(Keyboard.isLeftControlDown() ? 1 : 0);
    q.packet.p2(o);
    q.packet.p4_alt1(client.interfaceManager.member9130());
    q.packet.p2_alt2(client.interfaceManager.member9131());
    client.connectionManager.getWorldConnection().sendClientMessage(q);
    if (client.getUserDetails().getSlotID() !== o) {
        const player = client.playerList.getPlayer(o);
        player.getPosition(i);
        client.minimapOverlay.member9415(i[0], i[2], false);
        client.delayedStateChange.member9416(false);
    }
};
var a = function (r, o) {
    if (o.member9419 === undefined) {
        throw new Error('1439 ');
    }
    const q = r.member7670();
    return q !== undefined && o.member9419 !== undefined && q.toLowerCase() === o.member9419.toLowerCase();
};
MiniMenuAction.OP_MAPELEMENT1.execute = function (o) {
    d(ClientTriggerType.OPWORLDMAPELEMENT1, o);
};
MiniMenuAction.OP_MAPELEMENT2.execute = function (o) {
    d(ClientTriggerType.OPWORLDMAPELEMENT2, o);
};
MiniMenuAction.OP_MAPELEMENT3.execute = function (o) {
    d(ClientTriggerType.OPWORLDMAPELEMENT3, o);
};
MiniMenuAction.OP_MAPELEMENT4.execute = function (o) {
    d(ClientTriggerType.OPWORLDMAPELEMENT4, o);
};
MiniMenuAction.OP_MAPELEMENT5.execute = function (o) {
    d(ClientTriggerType.OPWORLDMAPELEMENT5, o);
};
var d = function (q, r) {
    const o = r.member9412();
    client.scriptRunner.member9301(q, r.member9414(), o);
};
