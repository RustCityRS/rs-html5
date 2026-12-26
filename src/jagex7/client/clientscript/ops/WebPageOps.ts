import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 855 obf: bootstrap.ep.a
let method_5089: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 855 obf: bootstrap.ep.b
let field_6517: {
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
};

// 855 obf: bootstrap.ep.c
// 855 obf: bootstrap.ep
export class WebPageOps {
    private constructor() {}

    // 855 obf: bootstrap.ep._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
    }): void {
        field_6517 = arg0;
    }
}

// 855 obf: bootstrap.cbk._rtu._bbz
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    method_5089(arg0.field_2760[arg0.field_2761], arg0.field_2760[arg0.field_2761 + 1], '', arg0.field_2758[--arg0.field_2759] == 1, false);
};

// 855 obf: bootstrap.cbk._rud._bbz
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759] == 1;
    const var3 = WebPage.method_2289() + var1;
    WebPage.method_3591(var3, var2);
};

// 855 obf: bootstrap.cbk._ruq._bbz
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 3;
    method_5089(
        arg0.field_2760[arg0.field_2761],
        arg0.field_2760[arg0.field_2761 + 1],
        arg0.field_2760[arg0.field_2761 + 2],
        arg0.field_2758[--arg0.field_2759] === 1,
        true
    );
};

// 855 obf: bootstrap.cbk._rtv._bbz
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2760[arg0.field_2761++] = CP1252.method_626(var1);
};

// 855 obf: bootstrap.ep.a
method_5089 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_6517.field_1579.method_1256();
    if (var1 !== undefined && var1.method_2383()) {
        const var2 = var1.method_1157(ClientProt.field_1498);
        var2.packet.method_178(
            (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg0) +
                (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg1) +
                (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(arg2) +
                1
        );
        var2.packet.method_643(arg0);
        var2.packet.method_643(arg1);
        var2.packet.method_643(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_179(var3);
        var1.method_1156(var2);
    }
};
