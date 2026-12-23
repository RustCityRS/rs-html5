// 858 bootstrap.blg (module 621)
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { MiniMenuEntry } from './MiniMenuEntry';
import type { Client } from '../../../Client';
import { MiniMenuAction } from './MiniMenuAction';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

export class MiniMenuActionsThreeDView {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static createMoveMessage(o: number, t: number, s: number) {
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
    }

    static member9418(u: number, q: string) {
        const r = client.playerList.member8333(a, {
            member9419: q
        });
        if (r !== null) {
            let s: ClientProt;
            if (u === 1) {
                s = ClientProt.OPPLAYER1;
            } else if (u === 2) {
                s = ClientProt.OPPLAYER2;
            } else if (u === 3) {
                s = ClientProt.OPPLAYER3;
            } else if (u === 4) {
                s = ClientProt.OPPLAYER4;
            } else if (u === 5) {
                s = ClientProt.OPPLAYER5;
            } else if (u === 6) {
                s = ClientProt.OPPLAYER6;
            } else if (u === 7) {
                s = ClientProt.OPPLAYER7;
            } else if (u === 8) {
                s = ClientProt.OPPLAYER8;
            } else if (u === 9) {
                s = ClientProt.OPPLAYER9;
            } else if (u === 10) {
                s = ClientProt.OPPLAYER10;
            } else {
                throw new Error('1438 ');
            }
            const worldConnection = client.connectionManager.getWorldConnection();
            const o = worldConnection.createGameMessage(s);
            o.packet.p2_alt2(r.getSlotID());
            o.packet.p1_alt2(0);
            client.connectionManager.getWorldConnection().sendClientMessage(o);
        }
    }

    static member9420(o: string) {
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
let client: typeof Client;
const i = new Float32Array(3);

MiniMenuAction.WALK.execute = (q) => {
    const player = client.getUserDetails().getPlayer();
    if (player !== undefined) {
        if (client.getUserDetails().member7909() > 0 && Keyboard.isLeftControlDown() && Keyboard.member3104()) {
            client.console.member9103(player.getLevel(), q.member9412(), q.member9413());
        } else {
            const o = MiniMenuActionsThreeDView.createMoveMessage(q.member9412(), q.member9413(), q.member9414());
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

MiniMenuAction.OP_LOC1.execute = (o) => {
    m(ClientProt.OPLOC1, o);
};
MiniMenuAction.OP_LOC2.execute = (o) => {
    m(ClientProt.OPLOC2, o);
};
MiniMenuAction.OP_LOC3.execute = (o) => {
    m(ClientProt.OPLOC3, o);
};
MiniMenuAction.OP_LOC4.execute = (o) => {
    m(ClientProt.OPLOC4, o);
};
MiniMenuAction.OP_LOC5.execute = (o) => {
    m(ClientProt.OPLOC5, o);
};
MiniMenuAction.OP_LOC6.execute = (o) => {
    m(ClientProt.OPLOC6, o);
};
MiniMenuAction.TGT_LOC.execute = (o) => {
    m(ClientProt.OPLOCT, o);
};
function m(r: ClientProt, q: MiniMenuEntry) {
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
}
MiniMenuAction.OP_NPC1.execute = MiniMenuAction.OP_NPC1_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC1, o);
};
MiniMenuAction.OP_NPC2.execute = MiniMenuAction.OP_NPC2_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC2, o);
};
MiniMenuAction.OP_NPC3.execute = MiniMenuAction.OP_NPC3_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC3, o);
};
MiniMenuAction.OP_NPC4.execute = MiniMenuAction.OP_NPC4_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC4, o);
};
MiniMenuAction.OP_NPC5.execute = MiniMenuAction.OP_NPC5_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC5, o);
};
MiniMenuAction.OP_NPC6.execute = MiniMenuAction.OP_NPC6_LOWPRIORITY.execute = (o) => {
    e(ClientProt.OPNPC6, o);
};
MiniMenuAction.TGT_NPC.execute = (o) => {
    e(ClientProt.OPNPCT, o);
};
function e(r: ClientProt, q: MiniMenuEntry) {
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
}
MiniMenuAction.OP_OBJ1.execute = (o) => {
    k(ClientProt.OPOBJ1, o);
};
MiniMenuAction.OP_OBJ2.execute = (o) => {
    k(ClientProt.OPOBJ2, o);
};
MiniMenuAction.OP_OBJ3.execute = (o) => {
    k(ClientProt.OPOBJ3, o);
};
MiniMenuAction.OP_OBJ4.execute = (o) => {
    k(ClientProt.OPOBJ4, o);
};
MiniMenuAction.OP_OBJ5.execute = (o) => {
    k(ClientProt.OPOBJ5, o);
};
MiniMenuAction.OP_OBJ6.execute = (o) => {
    k(ClientProt.OPOBJ6, o);
};
MiniMenuAction.TGT_OBJ.execute = (o) => {
    k(ClientProt.OPOBJT, o);
};
function k(r: ClientProt, q: MiniMenuEntry) {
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
}
MiniMenuAction.OP_PLAYER1.execute = (o) => {
    j(ClientProt.OPPLAYER1, o);
};
MiniMenuAction.OP_PLAYER2.execute = (o) => {
    j(ClientProt.OPPLAYER2, o);
};
MiniMenuAction.OP_PLAYER3.execute = (o) => {
    j(ClientProt.OPPLAYER3, o);
};
MiniMenuAction.OP_PLAYER4.execute = (o) => {
    j(ClientProt.OPPLAYER4, o);
};
MiniMenuAction.OP_PLAYER5.execute = (o) => {
    j(ClientProt.OPPLAYER5, o);
};
MiniMenuAction.OP_PLAYER6.execute = (o) => {
    j(ClientProt.OPPLAYER6, o);
};
MiniMenuAction.OP_PLAYER7.execute = (o) => {
    j(ClientProt.OPPLAYER7, o);
};
MiniMenuAction.OP_PLAYER8.execute = (o) => {
    j(ClientProt.OPPLAYER8, o);
};
MiniMenuAction.OP_PLAYER9.execute = (o) => {
    j(ClientProt.OPPLAYER9, o);
};
MiniMenuAction.OP_PLAYER10.execute = (o) => {
    j(ClientProt.OPPLAYER10, o);
};
MiniMenuAction.OP_PLAYER1_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER1, o);
};
MiniMenuAction.OP_PLAYER2_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER2, o);
};
MiniMenuAction.OP_PLAYER3_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER3, o);
};
MiniMenuAction.OP_PLAYER4_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER4, o);
};
MiniMenuAction.OP_PLAYER5_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER5, o);
};
MiniMenuAction.OP_PLAYER6_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER6, o);
};
MiniMenuAction.OP_PLAYER7_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER7, o);
};
MiniMenuAction.OP_PLAYER8_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER8, o);
};
MiniMenuAction.OP_PLAYER9_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER9, o);
};
MiniMenuAction.OP_PLAYER10_LOWPRIORITY.execute = (o) => {
    j(ClientProt.OPPLAYER10, o);
};
function j(r: ClientProt, q: MiniMenuEntry) {
    const worldConnection = client.connectionManager.getWorldConnection();
    const o = worldConnection.createGameMessage(r);
    o.packet.p2_alt2(q.member9414());
    o.packet.p1_alt2(Keyboard.isLeftControlDown() ? 1 : 0);
    client.connectionManager.getWorldConnection().sendClientMessage(o);
}
MiniMenuAction.TGT_PLAYER.execute = (o) => {
    h(o.member9414());
};
MiniMenuAction.TGT_SELF.execute = (o) => {
    h(client.getUserDetails().getSlotID());
};
function h(o: number) {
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
}
function a(r: PlayerEntity, o: { member9419: string }) {
    const q = r.member7670();
    return q !== undefined && o.member9419 !== undefined && q.toLowerCase() === o.member9419.toLowerCase();
}
MiniMenuAction.OP_MAPELEMENT1.execute = (o) => {
    d(ClientTriggerType.OPWORLDMAPELEMENT1, o);
};
MiniMenuAction.OP_MAPELEMENT2.execute = (o) => {
    d(ClientTriggerType.OPWORLDMAPELEMENT2, o);
};
MiniMenuAction.OP_MAPELEMENT3.execute = (o) => {
    d(ClientTriggerType.OPWORLDMAPELEMENT3, o);
};
MiniMenuAction.OP_MAPELEMENT4.execute = (o) => {
    d(ClientTriggerType.OPWORLDMAPELEMENT4, o);
};
MiniMenuAction.OP_MAPELEMENT5.execute = (o) => {
    d(ClientTriggerType.OPWORLDMAPELEMENT5, o);
};
function d(q: ClientTriggerType, r: MiniMenuEntry) {
    const o = r.member9412();
    client.scriptRunner.runMouseTrigger(q, r.member9414(), o);
}
