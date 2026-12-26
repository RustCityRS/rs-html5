import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 780 obf: bootstrap.ns.a
let field_5878: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_3528: { value: string } };
    // 780 obf: bootstrap._cld
    field_3529: {
        method_3185: () => number;
        method_3186: () => number;
        method_3187: () => number;
        method_3188: (arg0: string) => void;
        method_3189: () => void;
        method_3190: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3191: (arg0: boolean) => void;
        method_3192: () => void;
        method_3193: (arg0: number) => void;
        method_3194: () => boolean;
        method_3195: (arg0: string) => void;
        method_3196: () => void;
        method_3197: () => number;
        method_3198: () => string;
        method_3199: () => number;
    };

    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._clm
    field_2013: {
        method_3200: () => ServerConnection;
    };
};

// 780 obf: bootstrap.ns.b
// 780 obf: bootstrap.ns
export class AccountCreation {
    private constructor() {}

    // 780 obf: bootstrap.ns._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_3528: { value: string } };
        // 780 obf: bootstrap._cld
        field_3529: {
            method_3185: () => number;
            method_3186: () => number;
            method_3187: () => number;
            method_3188: (arg0: string) => void;
            method_3189: () => void;
            method_3190: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3191: (arg0: boolean) => void;
            method_3192: () => void;
            method_3193: (arg0: number) => void;
            method_3194: () => boolean;
            method_3195: (arg0: string) => void;
            method_3196: () => void;
            method_3197: () => number;
            method_3198: () => string;
            method_3199: () => number;
        };

        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_3200: () => ServerConnection;
        };
    }): void {
        field_5878 = arg0;
    }
}

// 780 obf: bootstrap.bfm._rxv._bce
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_5878.clientParameters.field_3528.value !== undefined) {
        arg0.field_2000[arg0.field_2001++] = field_5878.clientParameters.field_3528.value;
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rxa._bce
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5878.field_3529.method_3185();
};

// 780 obf: bootstrap.bfm._rxc._bce
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5878.field_3529.method_3186();
    arg0.field_1998[arg0.field_1999++] = var1;
};

// 780 obf: bootstrap.bfm._rxg._bce
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5878.field_3529.method_3187();
};

// 780 obf: bootstrap.bfm._qvl._bce
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    field_5878.field_3529.method_3188(var1);
};

// 780 obf: bootstrap.bfm._qvp._bce
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_5878.field_3529.method_3189();
};

// 780 obf: bootstrap.bfm._qvo._bce
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 3;
    arg0.field_1999 -= 2;
    field_5878.field_3529.method_3190(
        arg0.field_2000[arg0.field_2001],
        arg0.field_2000[arg0.field_2001 + 1],
        arg0.field_1998[arg0.field_1999],
        arg0.field_1998[arg0.field_1999 + 1] === 1,
        arg0.field_2000[arg0.field_2001 + 2]
    );
};

// 780 obf: bootstrap.bfm._qvx._bce
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_5878.field_3529.method_3191(true);
    field_5878.field_3529.method_3192();
};

// 780 obf: bootstrap.bfm._qvq._bce
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_5878.field_3529.method_3193(arg0.field_1998[--arg0.field_1999]);
};

// 780 obf: bootstrap.bfm._rxo._bce
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5878.field_3529.method_3194() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qvm._bce
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_5878.field_3529.method_3195(arg0.field_2000[--arg0.field_2001]);
};

// 780 obf: bootstrap.bfm._qvn._bce
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_5878.field_3529.method_3196();
};

// 780 obf: bootstrap.bfm._rxe._bce
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5878.field_3529.method_3197();
    const var1 = field_5878.field_3529.method_3198();
    arg0.field_2000[arg0.field_2001++] = var1 ?? '';
};

// 780 obf: bootstrap.bfm._rxd._bce
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5878.field_3529.method_3199();
};

// 780 obf: bootstrap.bfm._qsh._bce
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_1550(JavascriptFunction.field_1717);
};

// 780 obf: bootstrap.bfm._qsi._bce
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_1550(JavascriptFunction.field_1718);
};

// 780 obf: bootstrap.bfm._qos._bce
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    if (field_5878.getMainState() !== ClientState.field_3076 && field_5878.getMainState() !== ClientState.field_3077) {
        return;
    }
    const var2 = field_5878.field_2013.method_3200();
    const var3 = var2.method_1557(ClientProt.field_1833);
    var3.packet.method_286(Packet.method_280(var1));
    var3.packet.method_297(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qou._bce
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_2000[--arg0.field_2001];
    if (field_5878.getMainState() !== ClientState.field_3076 && field_5878.getMainState() !== ClientState.field_3077) {
        return;
    }
    const var3 = field_5878.field_2013.method_3200();
    const var4 = var3.method_1557(ClientProt.field_1834);
    var4.packet.method_288(Packet.method_280(var1) + Packet.method_280(var2));
    var4.packet.method_297(var1);
    var4.packet.method_297(var2);
    var3.method_1558(var4);
};

// 780 obf: bootstrap.bfm._qov._bce
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_2001 -= 1;
    arg0.field_1999 -= 3;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_1998[arg0.field_1999] === 1;
    const var3 = arg0.field_1998[arg0.field_1999 + 1] === 1;
    const var4 = arg0.field_1998[arg0.field_1999 + 2] === 1;
    if (field_5878.getMainState() !== ClientState.field_3076 && field_5878.getMainState() !== ClientState.field_3077) {
        return;
    }
    const var5 = field_5878.field_2013.method_3200();
    const var6 = var5.method_1557(ClientProt.field_1835);
    var6.packet.method_288(Packet.method_280(var1) + 1);
    var6.packet.method_297(var1);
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
    var6.packet.method_286(var7);
    var5.method_1558(var6);
};
