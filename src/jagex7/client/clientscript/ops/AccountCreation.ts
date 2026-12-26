import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 822 obf: bootstrap.zm.a
let field_6600: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2761: { value: string } };
    // 822 obf: bootstrap._cln
    field_3363: {
        method_3836: () => number;
        method_3837: () => number;
        method_3838: () => number;
        method_3839: (arg0: string) => void;
        method_3840: () => void;
        method_3841: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3842: (arg0: boolean) => void;
        method_3843: () => void;
        method_3844: (arg0: number) => void;
        method_3845: () => boolean;
        method_3846: (arg0: string) => void;
        method_3847: () => void;
        method_3848: () => number;
        method_3849: () => string;
        method_3850: () => number;
    };

    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2086: () => ServerConnection;
    };
};

// 822 obf: bootstrap.zm.b
// 822 obf: bootstrap.zm
export class AccountCreation {
    private constructor() {}

    // 822 obf: bootstrap.zm._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2761: { value: string } };
        // 822 obf: bootstrap._cln
        field_3363: {
            method_3836: () => number;
            method_3837: () => number;
            method_3838: () => number;
            method_3839: (arg0: string) => void;
            method_3840: () => void;
            method_3841: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3842: (arg0: boolean) => void;
            method_3843: () => void;
            method_3844: (arg0: number) => void;
            method_3845: () => boolean;
            method_3846: (arg0: string) => void;
            method_3847: () => void;
            method_3848: () => number;
            method_3849: () => string;
            method_3850: () => number;
        };

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2086: () => ServerConnection;
        };
    }): void {
        field_6600 = arg0;
    }
}

// 822 obf: bootstrap.wt._srm._bcg
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6600.clientParameters.field_2761.value !== undefined) {
        arg0.field_2681[arg0.field_2682++] = field_6600.clientParameters.field_2761.value;
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sqo._bcg
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6600.field_3363.method_3836();
};

// 822 obf: bootstrap.wt._sqq._bcg
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6600.field_3363.method_3837();
    arg0.field_2679[arg0.field_2680++] = var1;
};

// 822 obf: bootstrap.wt._squ._bcg
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6600.field_3363.method_3838();
};

// 822 obf: bootstrap.wt._rop._bcg
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    field_6600.field_3363.method_3839(var1);
};

// 822 obf: bootstrap.wt._rov._bcg
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6600.field_3363.method_3840();
};

// 822 obf: bootstrap.wt._rot._bcg
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 3;
    arg0.field_2680 -= 2;
    field_6600.field_3363.method_3841(
        arg0.field_2681[arg0.field_2682],
        arg0.field_2681[arg0.field_2682 + 1],
        arg0.field_2679[arg0.field_2680],
        arg0.field_2679[arg0.field_2680 + 1] === 1,
        arg0.field_2681[arg0.field_2682 + 2]
    );
};

// 822 obf: bootstrap.wt._rpg._bcg
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6600.field_3363.method_3842(true);
    field_6600.field_3363.method_3843();
};

// 822 obf: bootstrap.wt._roy._bcg
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6600.field_3363.method_3844(arg0.field_2679[--arg0.field_2680]);
};

// 822 obf: bootstrap.wt._srg._bcg
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6600.field_3363.method_3845() ? 1 : 0;
};

// 822 obf: bootstrap.wt._ror._bcg
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6600.field_3363.method_3846(arg0.field_2681[--arg0.field_2682]);
};

// 822 obf: bootstrap.wt._ros._bcg
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6600.field_3363.method_3847();
};

// 822 obf: bootstrap.wt._sqt._bcg
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6600.field_3363.method_3848();
    const var1 = field_6600.field_3363.method_3849();
    arg0.field_2681[arg0.field_2682++] = var1 ?? '';
};

// 822 obf: bootstrap.wt._sqs._bcg
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6600.field_3363.method_3850();
};

// 822 obf: bootstrap.wt._rkx._bcg
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2038(JavascriptFunction.field_2084);
};

// 822 obf: bootstrap.wt._rkz._bcg
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2038(JavascriptFunction.field_2085);
};

// 822 obf: bootstrap.wt._rhc._bcg
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    if (field_6600.getMainState() !== ClientState.field_3248 && field_6600.getMainState() !== ClientState.field_3249) {
        return;
    }
    const var2 = field_6600.field_2356.method_2086();
    const var3 = var2.method_2087(ClientProt.field_2011);
    var3.packet.method_119((Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var1));
    var3.packet.method_825(var1);
    var2.method_2088(var3);
};

// 822 obf: bootstrap.wt._rhd._bcg
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2681[--arg0.field_2682];
    if (field_6600.getMainState() !== ClientState.field_3248 && field_6600.getMainState() !== ClientState.field_3249) {
        return;
    }
    const var3 = field_6600.field_2356.method_2086();
    const var4 = var3.method_2087(ClientProt.field_2012);
    var4.packet.method_118(
        (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var1) +
            (Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var2)
    );
    var4.packet.method_825(var1);
    var4.packet.method_825(var2);
    var3.method_2088(var4);
};

// 822 obf: bootstrap.wt._rhf._bcg
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_2682 -= 1;
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2679[arg0.field_2680] === 1;
    const var3 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    const var4 = arg0.field_2679[arg0.field_2680 + 2] === 1;
    if (field_6600.getMainState() !== ClientState.field_3248 && field_6600.getMainState() !== ClientState.field_3249) {
        return;
    }
    const var5 = field_6600.field_2356.method_2086();
    const var6 = var5.method_2087(ClientProt.field_2013);
    var6.packet.method_118((Packet.method_813 as ((arg0: string) => number) & typeof Packet.method_813)(var1) + 1);
    var6.packet.method_825(var1);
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
    var6.packet.method_119(var7);
    var5.method_2088(var6);
};
