import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { CP1252 } from '../../../core/stringtools/CP1252';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { WebPage } from '../../network/packethandlers/WebPage';

// 858 obf: bootstrap.bsz.a
let method_3965: (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean) => void;

// 858 obf: bootstrap.bsz.b
let field_4619: {
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
};

// 858 obf: bootstrap.bsz.c
// 858 obf: bootstrap.bsz
export class WebPageOps {
    private constructor() {}

    // 858 obf: bootstrap.bsz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_4619 = arg0;
    }
}

// 858 obf: bootstrap.bli._rss._bcc
ClientScriptOpCode._openurl.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    method_3965(
        arg0.objectStack[arg0.objectStackPointer],
        arg0.objectStack[arg0.objectStackPointer + 1],
        '',
        arg0.intStack[--arg0.intStackPointer] == 1,
        false
    );
};

// 858 obf: bootstrap.bli._rta._bcc
ClientScriptOpCode._openurl_nologin.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer] == 1;
    const var3 = WebPage.getHTTPURL() + var1;
    WebPage.method_2582(var3, var2);
};

// 858 obf: bootstrap.bli._rtr._bcc
ClientScriptOpCode._openurl_shim.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 3;
    method_3965(
        arg0.objectStack[arg0.objectStackPointer],
        arg0.objectStack[arg0.objectStackPointer + 1],
        arg0.objectStack[arg0.objectStackPointer + 2],
        arg0.intStack[--arg0.intStackPointer] === 1,
        true
    );
};

// 858 obf: bootstrap.bli._rsu._bcc
ClientScriptOpCode._urlencode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = CP1252.method_20(var1);
};

// 858 obf: bootstrap.bsz.a
method_3965 = (arg0: string, arg1: string, arg2: string, arg3: boolean, arg4: boolean): void => {
    const var1 = field_4619.connectionManager.getConnection();
    if (var1 !== undefined && var1.isConnected()) {
        const var2 = var1.createGameMessage(ClientProt.URL_REQUEST);
        var2.packet.p2(Packet.sizejstr(arg0) + Packet.sizejstr(arg1) + Packet.sizejstr(arg2) + 1);
        var2.packet.pjstr(arg0);
        var2.packet.pjstr(arg1);
        var2.packet.pjstr(arg2);
        let var3 = 0;
        if (arg3) {
            var3 |= 1;
        }
        if (arg4) {
            var3 |= 2;
        }
        var2.packet.p1(var3);
        var1.sendClientMessage(var2);
    }
};
