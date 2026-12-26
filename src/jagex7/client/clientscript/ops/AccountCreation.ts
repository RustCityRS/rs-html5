import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 783 obf: bootstrap.ue.a
let field_6394: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_3373: { value: string } };
    // 783 obf: bootstrap._cks
    field_3074: {
        method_3775: () => number;
        method_3776: () => number;
        method_3777: () => number;
        method_3778: (arg0: string) => void;
        method_3779: () => void;
        method_3780: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3781: (arg0: boolean) => void;
        method_3782: () => void;
        method_3783: (arg0: number) => void;
        method_3784: () => boolean;
        method_3785: (arg0: string) => void;
        method_3786: () => void;
        method_3787: () => number;
        method_3788: () => string;
        method_3789: () => number;
    };

    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2171: () => ServerConnection;
    };
};

// 783 obf: bootstrap.ue.b
// 783 obf: bootstrap.ue
export class AccountCreation {
    private constructor() {}

    // 783 obf: bootstrap.ue._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_3373: { value: string } };
        // 783 obf: bootstrap._cks
        field_3074: {
            method_3775: () => number;
            method_3776: () => number;
            method_3777: () => number;
            method_3778: (arg0: string) => void;
            method_3779: () => void;
            method_3780: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3781: (arg0: boolean) => void;
            method_3782: () => void;
            method_3783: (arg0: number) => void;
            method_3784: () => boolean;
            method_3785: (arg0: string) => void;
            method_3786: () => void;
            method_3787: () => number;
            method_3788: () => string;
            method_3789: () => number;
        };

        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2171: () => ServerConnection;
        };
    }): void {
        field_6394 = arg0;
    }
}

// 783 obf: bootstrap.bfl._ryt._bbq
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6394.clientParameters.field_3373.value !== undefined) {
        arg0.field_824[arg0.field_825++] = field_6394.clientParameters.field_3373.value;
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rxw._bbq
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6394.field_3074.method_3775();
};

// 783 obf: bootstrap.bfl._rxy._bbq
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6394.field_3074.method_3776();
    arg0.field_822[arg0.field_823++] = var1;
};

// 783 obf: bootstrap.bfl._ryb._bbq
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6394.field_3074.method_3777();
};

// 783 obf: bootstrap.bfl._qwf._bbq
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    field_6394.field_3074.method_3778(var1);
};

// 783 obf: bootstrap.bfl._qwm._bbq
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6394.field_3074.method_3779();
};

// 783 obf: bootstrap.bfl._qwl._bbq
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 3;
    arg0.field_823 -= 2;
    field_6394.field_3074.method_3780(
        arg0.field_824[arg0.field_825],
        arg0.field_824[arg0.field_825 + 1],
        arg0.field_822[arg0.field_823],
        arg0.field_822[arg0.field_823 + 1] === 1,
        arg0.field_824[arg0.field_825 + 2]
    );
};

// 783 obf: bootstrap.bfl._qws._bbq
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6394.field_3074.method_3781(true);
    field_6394.field_3074.method_3782();
};

// 783 obf: bootstrap.bfl._qwn._bbq
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6394.field_3074.method_3783(arg0.field_822[--arg0.field_823]);
};

// 783 obf: bootstrap.bfl._ryl._bbq
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6394.field_3074.method_3784() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qwh._bbq
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6394.field_3074.method_3785(arg0.field_824[--arg0.field_825]);
};

// 783 obf: bootstrap.bfl._qwj._bbq
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6394.field_3074.method_3786();
};

// 783 obf: bootstrap.bfl._rya._bbq
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6394.field_3074.method_3787();
    const var1 = field_6394.field_3074.method_3788();
    arg0.field_824[arg0.field_825++] = var1 ?? '';
};

// 783 obf: bootstrap.bfl._rxz._bbq
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6394.field_3074.method_3789();
};

// 783 obf: bootstrap.bfl._qst._bbq
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_1749(JavascriptFunction.field_1715);
};

// 783 obf: bootstrap.bfl._qsv._bbq
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_1749(JavascriptFunction.field_1716);
};

// 783 obf: bootstrap.bfl._qop._bbq
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    if (field_6394.getMainState() !== ClientState.field_3065 && field_6394.getMainState() !== ClientState.field_3066) {
        return;
    }
    const var2 = field_6394.field_2649.method_2171();
    const var3 = var2.method_2172(ClientProt.field_2475);
    var3.packet.method_454((Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1));
    var3.packet.method_465(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qor._bbq
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_824[--arg0.field_825];
    if (field_6394.getMainState() !== ClientState.field_3065 && field_6394.getMainState() !== ClientState.field_3066) {
        return;
    }
    const var3 = field_6394.field_2649.method_2171();
    const var4 = var3.method_2172(ClientProt.field_2476);
    var4.packet.method_456(
        (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1) +
            (Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var2)
    );
    var4.packet.method_465(var1);
    var4.packet.method_465(var2);
    var3.method_2173(var4);
};

// 783 obf: bootstrap.bfl._qos._bbq
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_825 -= 1;
    arg0.field_823 -= 3;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_822[arg0.field_823] === 1;
    const var3 = arg0.field_822[arg0.field_823 + 1] === 1;
    const var4 = arg0.field_822[arg0.field_823 + 2] === 1;
    if (field_6394.getMainState() !== ClientState.field_3065 && field_6394.getMainState() !== ClientState.field_3066) {
        return;
    }
    const var5 = field_6394.field_2649.method_2171();
    const var6 = var5.method_2172(ClientProt.field_2477);
    var6.packet.method_456((Packet.method_449 as ((arg0: string) => number) & typeof Packet.method_449)(var1) + 1);
    var6.packet.method_465(var1);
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
    var6.packet.method_454(var7);
    var5.method_2173(var6);
};
