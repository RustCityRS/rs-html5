import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 822 obf: bootstrap.jp.a
let method_4745: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 822 obf: bootstrap.jp.b
let field_5831: {
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => ServerConnection;
    };
};

// 822 obf: bootstrap.jp.c
// 822 obf: bootstrap.jp
export class WebPageOps {
    private constructor() {}

    // 822 obf: bootstrap.jp._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => ServerConnection;
        };
    }): void {
        field_5831 = arg0;
    }
}

// 822 obf: bootstrap.wt._rkc._bcg
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    method_4745(arg0.field_2681[arg0.field_2682], arg0.field_2681[arg0.field_2682 + 1], '', arg0.field_2679[--arg0.field_2680] == 1, false);
};

// 822 obf: bootstrap.wt._rkl._bcg
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680] == 1;
    const var3 = WebPage.method_2084() + var1;
    WebPage.method_2158(var3, var2);
};

// 822 obf: bootstrap.wt._rld._bcg
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 3;
    method_4745(
        arg0.field_2681[arg0.field_2682],
        arg0.field_2681[arg0.field_2682 + 1],
        arg0.field_2681[arg0.field_2682 + 2],
        arg0.field_2679[--arg0.field_2680] === 1,
        true
    );
};

// 822 obf: bootstrap.wt._rke._bcg
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2681[arg0.field_2682++] = CP1252.method_376(var1);
};

// 822 obf: bootstrap.jp.a
method_4745 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_5831.field_2356.method_2343();
    if (var1 !== undefined && var1.method_2174()) {
        const var2 = var1.method_2087(ClientProt.field_1967);
        var2.packet.method_118(
            (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg0) +
                (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg1) +
                (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(arg2) +
                1
        );
        var2.packet.method_825(arg0);
        var2.packet.method_825(arg1);
        var2.packet.method_825(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_119(var3);
        var1.method_2088(var2);
    }
};
