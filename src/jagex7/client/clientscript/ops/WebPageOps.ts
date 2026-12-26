import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 854 obf: bootstrap.bup.a
let method_5110: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 854 obf: bootstrap.bup.b
let field_6449: {
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
};

// 854 obf: bootstrap.bup.c
// 854 obf: bootstrap.bup
export class WebPageOps {
    private constructor() {}

    // 854 obf: bootstrap.bup._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_6449 = arg0;
    }
}

// 854 obf: bootstrap.zv._rup._bcb
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    method_5110(arg0.field_2645[arg0.field_2646], arg0.field_2645[arg0.field_2646 + 1], '', arg0.field_2643[--arg0.field_2644] == 1, false);
};

// 854 obf: bootstrap.zv._ruw._bcb
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644] == 1;
    const var3 = WebPage.method_2297() + var1;
    WebPage.method_2880(var3, var2);
};

// 854 obf: bootstrap.zv._rvk._bcb
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 3;
    method_5110(
        arg0.field_2645[arg0.field_2646],
        arg0.field_2645[arg0.field_2646 + 1],
        arg0.field_2645[arg0.field_2646 + 2],
        arg0.field_2643[--arg0.field_2644] === 1,
        true
    );
};

// 854 obf: bootstrap.zv._ruq._bcb
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2645[arg0.field_2646++] = CP1252.method_140(var1);
};

// 854 obf: bootstrap.bup.a
method_5110 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_6449.field_3052.getConnection();
    if (var1 !== undefined && var1.method_2917()) {
        const var2 = var1.method_2435(ClientProt.field_2997);
        var2.packet.method_151(
            (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg0) +
                (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg1) +
                (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(arg2) +
                1
        );
        var2.packet.method_159(arg0);
        var2.packet.method_159(arg1);
        var2.packet.method_159(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_149(var3);
        var1.method_2436(var2);
    }
};
