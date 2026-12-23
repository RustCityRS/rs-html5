// 858 bootstrap.iu (module 722)
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { StringTools } from '../../../core/stringtools/StringTools';

ServerProt.UPDATE_FRIENDLIST.handler = (packet, size) => {
    const A = client.relationshipManager;
    while (packet.getPos() < size) {
        let z = true;
        const C = packet.g1() === 1;
        const D = packet.gjstr();
        const q = packet.gjstr();
        const v = packet.g2();
        const n = packet.g1();
        const h = packet.g1();
        const i = (h & 1) !== 0;
        const k = (h & 2) !== 0;
        let o = '';
        let m = -1;
        let g = 0;
        if (v > 0) {
            o = packet.gjstr();
            m = packet.g1();
            g = packet.g4();
        }
        const e = packet.gjstr();
        for (let B = 0; B < A.member7106(); B++) {
            const t = A.member7103(B);
            if (!C && D === t.name) {
                if (v !== t.status) {
                    let u = true;
                    let x = 0;
                    while (x < A.member7129()) {
                        const y = A.member7126(x);
                        if (y.name === D) {
                            if (v !== 0 && y.member7141 === 0) {
                                A.member7128(x);
                                u = false;
                            } else if (v === 0 && y.member7141 !== 0) {
                                A.member7128(x);
                                u = false;
                            }
                        }
                        x++;
                    }
                    if (u) {
                        A.member7127({
                            member3535: Date.now() / 1000,
                            name: D,
                            member7141: v
                        });
                    }
                }
                t.name = D;
                t.member7117 = q;
                t.status = v;
                t.member9329 = o;
                t.member8321 = n;
                t.member9330 = m;
                t.member7112 = k;
                t.member7113 = i;
                t.member9325 = g;
                t.member7143 = e;
                z = false;
                break;
            } else if (StringTools.toBaseDisplayName(q, A.member7092()) === StringTools.toBaseDisplayName(t.name, A.member7092())) {
                t.name = D;
                t.member7117 = q;
                z = false;
                break;
            }
        }
        if (z && A.member7106() < A.member7107) {
            A.member7104({
                name: D,
                member7117: q,
                status: v,
                member9329: o,
                member8321: n,
                member9330: m,
                member7112: k,
                member7113: i,
                member9325: g,
                member7143: e
            });
        }
    }
    A.member7134(A.member7132);
    client.transmissionManager.setFriendTransmitted();
    A.member7114();
    client.playerList.iteratePlayers(refreshPlayer);
    A.member7138();
};
function refreshPlayer(player: PlayerEntity): void {
    player.member7911();
}
ServerProt.FRIENDLIST_LOADED.handler = (packet, size) => {
    const g = client.relationshipManager;
    g.member7134(g.member7131);
    client.transmissionManager.setFriendTransmitted();
    g.member7138();
};
ServerProt.CHAT_FILTER_SETTINGS_PRIVATECHAT.handler = (packet, size) => {
    client.relationshipManager.setPrivateChatFilter(packet.g1());
};
