import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 783 obf: bootstrap.pw.a
let method_5081: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 783 obf: bootstrap.pw.b
let field_6482: {
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
};

// 783 obf: bootstrap.pw.c
// 783 obf: bootstrap.pw
export class WebPageOps {
    private constructor() {}

    // 783 obf: bootstrap.pw._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => ServerConnection;
        };
    }): void {
        field_6482 = arg0;
    }
}

// 783 obf: bootstrap.bfl._qrx._bbq
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    method_5081(arg0.field_824[arg0.field_825], arg0.field_824[arg0.field_825 + 1], '', arg0.field_822[--arg0.field_823] == 1, false);
};

// 783 obf: bootstrap.bfl._qsi._bbq
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823] == 1;
    const var3 = WebPage.method_1760() + var1;
    WebPage.method_1950(var3, var2);
};

// 783 obf: bootstrap.bfl._qsy._bbq
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 3;
    method_5081(
        arg0.field_824[arg0.field_825],
        arg0.field_824[arg0.field_825 + 1],
        arg0.field_824[arg0.field_825 + 2],
        arg0.field_822[--arg0.field_823] === 1,
        true
    );
};

// 783 obf: bootstrap.bfl._qrz._bbq
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_824[arg0.field_825++] = CP1252.method_445(var1);
};

// 783 obf: bootstrap.pw.a
method_5081 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_6482.field_2649.method_2620();
    if (var1 !== undefined && var1.method_2259()) {
        const var2 = var1.method_2172(ClientProt.field_2435);
        var2.packet.method_456(
            (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(arg0) +
                (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(arg1) +
                (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(arg2) +
                1
        );
        var2.packet.method_465(arg0);
        var2.packet.method_465(arg1);
        var2.packet.method_465(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_454(var3);
        var1.method_2173(var2);
    }
};
