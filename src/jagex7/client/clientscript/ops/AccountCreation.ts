import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 789 obf: bootstrap.jw.a
let field_6296: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_3452: { value: string } };
    // 789 obf: bootstrap._clh
    field_2511: {
        method_3677: () => number;
        method_3678: () => number;
        method_3679: () => number;
        method_3680: (arg0: string) => void;
        method_3681: () => void;
        method_3682: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3683: (arg0: boolean) => void;
        method_3684: () => void;
        method_3685: (arg0: number) => void;
        method_3686: () => boolean;
        method_3687: (arg0: string) => void;
        method_3688: () => void;
        method_3689: () => number;
        method_3690: () => string;
        method_3691: () => number;
    };

    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2227: () => ServerConnection;
    };
};

// 789 obf: bootstrap.jw.b
// 789 obf: bootstrap.jw
export class AccountCreation {
    private constructor() {}

    // 789 obf: bootstrap.jw._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_3452: { value: string } };
        // 789 obf: bootstrap._clh
        field_2511: {
            method_3677: () => number;
            method_3678: () => number;
            method_3679: () => number;
            method_3680: (arg0: string) => void;
            method_3681: () => void;
            method_3682: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3683: (arg0: boolean) => void;
            method_3684: () => void;
            method_3685: (arg0: number) => void;
            method_3686: () => boolean;
            method_3687: (arg0: string) => void;
            method_3688: () => void;
            method_3689: () => number;
            method_3690: () => string;
            method_3691: () => number;
        };

        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2227: () => ServerConnection;
        };
    }): void {
        field_6296 = arg0;
    }
}

// 789 obf: bootstrap.ww._sic._bbn
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6296.clientParameters.field_3452.value !== undefined) {
        arg0.field_2155[arg0.field_2156++] = field_6296.clientParameters.field_3452.value;
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._shd._bbn
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6296.field_2511.method_3677();
};

// 789 obf: bootstrap.ww._she._bbn
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6296.field_2511.method_3678();
    arg0.field_2153[arg0.field_2154++] = var1;
};

// 789 obf: bootstrap.ww._shj._bbn
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6296.field_2511.method_3679();
};

// 789 obf: bootstrap.ww._red._bbn
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    field_6296.field_2511.method_3680(var1);
};

// 789 obf: bootstrap.ww._rek._bbn
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6296.field_2511.method_3681();
};

// 789 obf: bootstrap.ww._rei._bbn
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 3;
    arg0.field_2154 -= 2;
    field_6296.field_2511.method_3682(
        arg0.field_2155[arg0.field_2156],
        arg0.field_2155[arg0.field_2156 + 1],
        arg0.field_2153[arg0.field_2154],
        arg0.field_2153[arg0.field_2154 + 1] === 1,
        arg0.field_2155[arg0.field_2156 + 2]
    );
};

// 789 obf: bootstrap.ww._rer._bbn
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6296.field_2511.method_3683(true);
    field_6296.field_2511.method_3684();
};

// 789 obf: bootstrap.ww._rel._bbn
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6296.field_2511.method_3685(arg0.field_2153[--arg0.field_2154]);
};

// 789 obf: bootstrap.ww._sht._bbn
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6296.field_2511.method_3686() ? 1 : 0;
};

// 789 obf: bootstrap.ww._ree._bbn
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6296.field_2511.method_3687(arg0.field_2155[--arg0.field_2156]);
};

// 789 obf: bootstrap.ww._reg._bbn
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6296.field_2511.method_3688();
};

// 789 obf: bootstrap.ww._shh._bbn
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6296.field_2511.method_3689();
    const var1 = field_6296.field_2511.method_3690();
    arg0.field_2155[arg0.field_2156++] = var1 ?? '';
};

// 789 obf: bootstrap.ww._shg._bbn
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6296.field_2511.method_3691();
};

// 789 obf: bootstrap.ww._raz._bbn
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2212(JavascriptFunction.field_2461);
};

// 789 obf: bootstrap.ww._rbb._bbn
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2212(JavascriptFunction.field_2462);
};

// 789 obf: bootstrap.ww._qxb._bbn
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    if (field_6296.getMainState() !== ClientState.field_2239 && field_6296.getMainState() !== ClientState.field_2240) {
        return;
    }
    const var2 = field_6296.field_2370.method_2227();
    const var3 = var2.method_2082(ClientProt.field_2359);
    var3.packet.method_187((Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var1));
    var3.packet.method_287(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qxc._bbn
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2155[--arg0.field_2156];
    if (field_6296.getMainState() !== ClientState.field_2239 && field_6296.getMainState() !== ClientState.field_2240) {
        return;
    }
    const var3 = field_6296.field_2370.method_2227();
    const var4 = var3.method_2082(ClientProt.field_2360);
    var4.packet.method_186(
        (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var1) +
            (Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var2)
    );
    var4.packet.method_287(var1);
    var4.packet.method_287(var2);
    var3.method_2083(var4);
};

// 789 obf: bootstrap.ww._qxe._bbn
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_2156 -= 1;
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2153[arg0.field_2154] === 1;
    const var3 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    const var4 = arg0.field_2153[arg0.field_2154 + 2] === 1;
    if (field_6296.getMainState() !== ClientState.field_2239 && field_6296.getMainState() !== ClientState.field_2240) {
        return;
    }
    const var5 = field_6296.field_2370.method_2227();
    const var6 = var5.method_2082(ClientProt.field_2361);
    var6.packet.method_186((Packet.method_273 as ((arg0: string) => number) & typeof Packet.method_273)(var1) + 1);
    var6.packet.method_287(var1);
    let var7 = 0;
    if (var2) {
        var7 |= 1;
    }
    if (var3) {
        var7 |= 2;
    }
    if (var4) {
        var7 |= 4;
    }
    var6.packet.method_187(var7);
    var5.method_2083(var6);
};
