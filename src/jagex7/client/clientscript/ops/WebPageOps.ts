import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 780 obf: bootstrap.bbm.a
let method_4410: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 780 obf: bootstrap.bbm.b
let field_5117: {
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => ServerConnection;
    };
};

// 780 obf: bootstrap.bbm.c
// 780 obf: bootstrap.bbm
export class WebPageOps {
    private constructor() {}

    // 780 obf: bootstrap.bbm._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => ServerConnection;
        };
    }): void {
        field_5117 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qrq._bce
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    method_4410(arg0.field_2000[arg0.field_2001], arg0.field_2000[arg0.field_2001 + 1], '', arg0.field_1998[--arg0.field_1999] == 1, false);
};

// 780 obf: bootstrap.bfm._qry._bce
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999] == 1;
    const var3 = WebPage.method_1554() + var1;
    WebPage.method_1553(var3, var2);
};

// 780 obf: bootstrap.bfm._qsl._bce
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 3;
    method_4410(
        arg0.field_2000[arg0.field_2001],
        arg0.field_2000[arg0.field_2001 + 1],
        arg0.field_2000[arg0.field_2001 + 2],
        arg0.field_1998[--arg0.field_1999] === 1,
        true
    );
};

// 780 obf: bootstrap.bfm._qrr._bce
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_2000[arg0.field_2001++] = CP1252.method_224(var1);
};

// 780 obf: bootstrap.bbm.a
method_4410 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_5117.field_2013.method_1555();
    if (var1 !== undefined && var1.method_1556()) {
        const var2 = var1.method_1557(ClientProt.field_1795);
        var2.packet.method_288(Packet.method_280(arg0) + Packet.method_280(arg1) + Packet.method_280(arg2) + 1);
        var2.packet.method_297(arg0);
        var2.packet.method_297(arg1);
        var2.packet.method_297(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.method_286(var3);
        var1.method_1558(var2);
    }
};
