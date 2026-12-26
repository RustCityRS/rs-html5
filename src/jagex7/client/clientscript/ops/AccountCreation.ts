import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 855 obf: bootstrap.bcf.a
let field_6156: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_3536: { value: string } };
    // 855 obf: bootstrap._clm
    field_3537: {
        method_3149: () => number;
        method_3150: () => number;
        method_3148: () => number;
        method_3156: (arg0: string) => void;
        method_3140: () => void;
        method_3159: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3139: (arg0: boolean) => void;
        method_3154: () => void;
        method_3160: (arg0: number) => void;
        method_3138: () => boolean;
        method_3157: (arg0: string) => void;
        method_3158: () => void;
        method_3146: () => number;
        method_3147: () => string;
        method_3143: () => number;
    };

    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._clt
    field_1579: {
        method_3123: () => ServerConnection;
    };
};

// 855 obf: bootstrap.bcf.b
// 855 obf: bootstrap.bcf
export class AccountCreation {
    private constructor() {}

    // 855 obf: bootstrap.bcf._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_3536: { value: string } };
        // 855 obf: bootstrap._clm
        field_3537: {
            method_3149: () => number;
            method_3150: () => number;
            method_3148: () => number;
            method_3156: (arg0: string) => void;
            method_3140: () => void;
            method_3159: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3139: (arg0: boolean) => void;
            method_3154: () => void;
            method_3160: (arg0: number) => void;
            method_3138: () => boolean;
            method_3157: (arg0: string) => void;
            method_3158: () => void;
            method_3146: () => number;
            method_3147: () => string;
            method_3143: () => number;
        };

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_3123: () => ServerConnection;
        };
    }): void {
        field_6156 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tbt._bbz
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6156.clientParameters.field_3536.value !== undefined) {
        arg0.field_2760[arg0.field_2761++] = field_6156.clientParameters.field_3536.value;
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._tav._bbz
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6156.field_3537.method_3149();
};

// 855 obf: bootstrap.cbk._tax._bbz
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6156.field_3537.method_3150();
    arg0.field_2758[arg0.field_2759++] = var1;
};

// 855 obf: bootstrap.cbk._tbb._bbz
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6156.field_3537.method_3148();
};

// 855 obf: bootstrap.cbk._ryd._bbz
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    field_6156.field_3537.method_3156(var1);
};

// 855 obf: bootstrap.cbk._ryi._bbz
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6156.field_3537.method_3140();
};

// 855 obf: bootstrap.cbk._ryh._bbz
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 3;
    arg0.field_2759 -= 2;
    field_6156.field_3537.method_3159(
        arg0.field_2760[arg0.field_2761],
        arg0.field_2760[arg0.field_2761 + 1],
        arg0.field_2758[arg0.field_2759],
        arg0.field_2758[arg0.field_2759 + 1] === 1,
        arg0.field_2760[arg0.field_2761 + 2]
    );
};

// 855 obf: bootstrap.cbk._rys._bbz
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6156.field_3537.method_3139(true);
    field_6156.field_3537.method_3154();
};

// 855 obf: bootstrap.cbk._ryk._bbz
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6156.field_3537.method_3160(arg0.field_2758[--arg0.field_2759]);
};

// 855 obf: bootstrap.cbk._tbm._bbz
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6156.field_3537.method_3138() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._ryf._bbz
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6156.field_3537.method_3157(arg0.field_2760[--arg0.field_2761]);
};

// 855 obf: bootstrap.cbk._ryg._bbz
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6156.field_3537.method_3158();
};

// 855 obf: bootstrap.cbk._taz._bbz
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6156.field_3537.method_3146();
    const var1 = field_6156.field_3537.method_3147();
    arg0.field_2760[arg0.field_2761++] = var1 ?? '';
};

// 855 obf: bootstrap.cbk._tay._bbz
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6156.field_3537.method_3143();
};

// 855 obf: bootstrap.cbk._rul._bbz
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_443(JavascriptFunction.field_773);
};

// 855 obf: bootstrap.cbk._run._bbz
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_443(JavascriptFunction.field_774);
};

// 855 obf: bootstrap.cbk._rqt._bbz
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    if (field_6156.getMainState() !== ClientState.field_785 && field_6156.getMainState() !== ClientState.field_786) {
        return;
    }
    const var2 = field_6156.field_1579.method_3123();
    const var3 = var2.method_1157(ClientProt.field_1544);
    var3.packet.method_179((Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var1));
    var3.packet.method_643(var1);
    var2.method_1156(var3);
};

// 855 obf: bootstrap.cbk._rqv._bbz
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2760[--arg0.field_2761];
    if (field_6156.getMainState() !== ClientState.field_785 && field_6156.getMainState() !== ClientState.field_786) {
        return;
    }
    const var3 = field_6156.field_1579.method_3123();
    const var4 = var3.method_1157(ClientProt.field_1545);
    var4.packet.method_178(
        (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var1) +
            (Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var2)
    );
    var4.packet.method_643(var1);
    var4.packet.method_643(var2);
    var3.method_1156(var4);
};

// 855 obf: bootstrap.cbk._rqx._bbz
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_2761 -= 1;
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2758[arg0.field_2759] === 1;
    const var3 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    const var4 = arg0.field_2758[arg0.field_2759 + 2] === 1;
    if (field_6156.getMainState() !== ClientState.field_785 && field_6156.getMainState() !== ClientState.field_786) {
        return;
    }
    const var5 = field_6156.field_1579.method_3123();
    const var6 = var5.method_1157(ClientProt.field_1546);
    var6.packet.method_178((Packet.method_630 as ((arg0: string) => number) & typeof Packet.method_630)(var1) + 1);
    var6.packet.method_643(var1);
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
    var6.packet.method_179(var7);
    var5.method_1156(var6);
};
