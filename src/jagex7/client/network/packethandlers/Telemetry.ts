// 858 bootstrap.biv (module 737)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { TelemetryGrid } from '../../../game/runetek5/telemetry/grid/TelemetryGrid';
import { TelemetryGridGroup } from '../../../game/runetek5/telemetry/grid/TelemetryGridGroup';
export class Telemetry {
    static init(c) {
        a = c;
    }
}
let a;
ServerProt.TELEMETRY_GRID_FULL.handler = function (packet, size) {
    TelemetryGrid.clear();
    const m = packet.g1();
    for (let o = 0; o < m; o++) {
        const d = packet.g4s();
        const n = TelemetryGridGroup(d);
        TelemetryGrid.member9170(n);
        const i = packet.g1();
        for (var e = 0; e < i; e++) {
            n.member10073(packet.g4s());
        }
        const k = packet.g1();
        for (var e = 0; e < k; e++) {
            n.member10070(packet.g4s());
        }
        for (let h = 0; h < i; h++) {
            n.member10069(h, packet.g1() === 1);
            for (let j = 0; j < k; j++) {
                if (packet.g1() === 0) {
                    n.member10076(h, j, null);
                } else {
                    n.member10076(h, j, packet.g4s());
                }
            }
        }
    }
};
ServerProt.TELEMETRY_GRID_VALUES_DELTA.handler = function (packet, size) {
    const pos = packet.getPos();
    let g = packet.g1s();
    while (g !== -1) {
        let i = packet.g1s();
        while (i !== -1) {
            let c = packet.g1s();
            while (c !== -1) {
                TelemetryGrid.member3966(g).member10076(i, c, packet.g4s());
                c = packet.g1s();
                if (pos + size < packet.getPos()) {
                    throw new Error('1392 ');
                }
            }
            i = packet.g1s();
        }
        g = packet.g1s();
    }
};
ServerProt.TELEMETRY_GRID_ADD_GROUP.handler = function (packet, size) {
    const c = packet.g4s_alt3();
    const e = packet.g1s_alt1();
    TelemetryGrid.member9170(TelemetryGridGroup(c), e);
};
ServerProt.TELEMETRY_GRID_REMOVE_GROUP.handler = function (packet, size) {
    const d = packet.g1_alt2();
    TelemetryGrid.member9171(d);
};
ServerProt.TELEMETRY_GRID_ADD_ROW.handler = function (packet, size) {
    const e = packet.g4s_alt1();
    const h = packet.g1s_alt1();
    const d = packet.g1_alt3();
    TelemetryGrid.member3966(d).member10073(e, h);
};
ServerProt.TELEMETRY_GRID_REMOVE_ROW.handler = function (packet, size) {
    const d = packet.g1_alt2();
    const g = packet.g1();
    TelemetryGrid.member3966(d).member10074(g);
};
ServerProt.TELEMETRY_GRID_SET_ROW_PINNED.handler = function (packet, size) {
    const h = packet.g1_alt2();
    const c = packet.g1_alt2() == 1;
    const e = packet.g1_alt2();
    TelemetryGrid.member3966(e).member10069(h, c);
};
ServerProt.TELEMETRY_GRID_MOVE_ROW.handler = function (packet, size) {
    const g = packet.g1();
    const c = packet.g1();
    const d = packet.g1_alt2();
    TelemetryGrid.member3966(g).member10072(d, c);
};
ServerProt.TELEMETRY_GRID_ADD_COLUMN.handler = function (packet, size) {
    const g = packet.g4s_alt2();
    const e = packet.g1_alt2();
    const c = packet.g1s_alt2();
    TelemetryGrid.member3966(e).member10070(g, c);
};
ServerProt.TELEMETRY_GRID_REMOVE_COLUMN.handler = function (packet, size) {
    const c = packet.g1();
    const e = packet.g1_alt2();
    TelemetryGrid.member3966(e).member10071(c);
};
ServerProt.TELEMETRY_GRID_MOVE_COLUMN.handler = function (packet, size) {
    const c = packet.g1();
    const d = packet.g1_alt1();
    const g = packet.g1_alt3();
    TelemetryGrid.member3966(g).member10075(d, c);
};
ServerProt.TELEMETRY_CLEAR_GRID_VALUE.handler = function (packet, size) {
    const h = packet.g1_alt2();
    const e = packet.g1_alt2();
    const c = packet.g1_alt2();
    TelemetryGrid.member3966(e).member10076(h, c, null);
};
