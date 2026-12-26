import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 831 obf: bootstrap.gu.a
let method_5272: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 831 obf: bootstrap.gu.b
let field_7099: {
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
};

// 831 obf: bootstrap.gu.c
// 831 obf: bootstrap.gu
export class WebPageOps {
    private constructor() {}

    // 831 obf: bootstrap.gu._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
    }): void {
        field_7099 = arg0;
    }
}

// 831 obf: bootstrap.re._rtc._bcq
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    method_5272(arg0.field_641[arg0.field_642], arg0.field_641[arg0.field_642 + 1], '', arg0.field_639[--arg0.field_640] == 1, false);
};

// 831 obf: bootstrap.re._rtm._bcq
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640] == 1;
    const var3 = WebPage.method_2568() + var1;
    WebPage.method_3515(var3, var2);
};

// 831 obf: bootstrap.re._rue._bcq
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 3;
    method_5272(
        arg0.field_641[arg0.field_642],
        arg0.field_641[arg0.field_642 + 1],
        arg0.field_641[arg0.field_642 + 2],
        arg0.field_639[--arg0.field_640] === 1,
        true
    );
};

// 831 obf: bootstrap.re._rte._bcq
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_641[arg0.field_642++] = CP1252.method_201(var1);
};

// 831 obf: bootstrap.gu.a
method_5272 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_7099.field_3318.method_2754();
    if (var1 !== undefined && var1.method_2376()) {
        const var2 = var1.method_2384(ClientProt.field_3263);
        var2.packet.method_212(
            (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg0) +
                (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg1) +
                (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(arg2) +
                1
        );
        var2.packet.method_221(arg0);
        var2.packet.method_221(arg1);
        var2.packet.method_221(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_210(var3);
        var1.method_2385(var2);
    }
};
