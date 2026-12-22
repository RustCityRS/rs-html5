// 858 bootstrap.bzp (module 441)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
export const Ignores = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Ignores.init = init;
ServerProt.UPDATE_IGNORELIST.handler = function (packet, size) {
    const m = a.relationshipManager;
    while (packet.getPos() < size) {
        const e = packet.g1();
        const i = (e & 1) === 1;
        const r = (e & 2) === 2;
        const d = packet.gjstr();
        const q = packet.gjstr();
        const h = packet.gjstr();
        let o = true;
        for (let k = 0; k < m.member7121(); k++) {
            const g = m.member7118(k);
            if (i && m.member7140(q, g.name)) {
                g.name = d;
                g.member7117 = q;
                g.member7143 = h;
                o = false;
                break;
            } else if (m.member7140(d, g.name)) {
                g.name = d;
                g.member7117 = q;
                g.member7143 = h;
                o = false;
                break;
            }
        }
        if (o && m.member7121() < m.member7122) {
            m.member7119({
                name: d,
                member7117: q,
                member7143: h,
                temp: r
            });
        }
    }
    a.transmissionManager.member7144();
    m.member7138();
};
