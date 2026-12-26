import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 789 obf: bootstrap.bmv.a
let method_4723: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 789 obf: bootstrap.bmv.b
let field_5998: {
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => ServerConnection;
    };
};

// 789 obf: bootstrap.bmv.c
// 789 obf: bootstrap.bmv
export class WebPageOps {
    private constructor() {}

    // 789 obf: bootstrap.bmv._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => ServerConnection;
        };
    }): void {
        field_5998 = arg0;
    }
}

// 789 obf: bootstrap.ww._rai._bbn
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    method_4723(arg0.field_2155[arg0.field_2156], arg0.field_2155[arg0.field_2156 + 1], '', arg0.field_2153[--arg0.field_2154] == 1, false);
};

// 789 obf: bootstrap.ww._ras._bbn
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154] == 1;
    const var3 = WebPage.method_2210() + var1;
    WebPage.method_3130(var3, var2);
};

// 789 obf: bootstrap.ww._rbf._bbn
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 3;
    method_4723(
        arg0.field_2155[arg0.field_2156],
        arg0.field_2155[arg0.field_2156 + 1],
        arg0.field_2155[arg0.field_2156 + 2],
        arg0.field_2153[--arg0.field_2154] === 1,
        true
    );
};

// 789 obf: bootstrap.ww._rak._bbn
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2155[arg0.field_2156++] = CP1252.method_269(var1);
};

// 789 obf: bootstrap.bmv.a
method_4723 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_5998.field_2370.method_2081();
    if (var1 !== undefined && var1.method_2250()) {
        const var2 = var1.method_2082(ClientProt.field_2316);
        var2.packet.method_186(
            (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg0) +
                (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg1) +
                (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(arg2) +
                1
        );
        var2.packet.method_287(arg0);
        var2.packet.method_287(arg1);
        var2.packet.method_287(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_187(var3);
        var1.method_2083(var2);
    }
};
