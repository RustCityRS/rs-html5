import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 854 obf: bootstrap.bys.a
let field_6444: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2619: { value: string } };
    // 854 obf: bootstrap._cmd
    field_3417: {
        method_3557: () => number;
        method_3558: () => number;
        method_3559: () => number;
        method_3560: (arg0: string) => void;
        method_3561: () => void;
        method_3562: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3563: (arg0: boolean) => void;
        method_3564: () => void;
        method_3565: (arg0: number) => void;
        method_3566: () => boolean;
        method_3567: (arg0: string) => void;
        method_3568: () => void;
        method_3569: () => number;
        method_3570: () => string;
        method_3571: () => number;
    };

    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._cmn
    field_3052: {
        getLobbyConnection: () => ServerConnection;
    };
};

// 854 obf: bootstrap.bys.b
// 854 obf: bootstrap.bys
export class AccountCreation {
    private constructor() {}

    // 854 obf: bootstrap.bys._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2619: { value: string } };
        // 854 obf: bootstrap._cmd
        field_3417: {
            method_3557: () => number;
            method_3558: () => number;
            method_3559: () => number;
            method_3560: (arg0: string) => void;
            method_3561: () => void;
            method_3562: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3563: (arg0: boolean) => void;
            method_3564: () => void;
            method_3565: (arg0: number) => void;
            method_3566: () => boolean;
            method_3567: (arg0: string) => void;
            method_3568: () => void;
            method_3569: () => number;
            method_3570: () => string;
            method_3571: () => number;
        };

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getLobbyConnection: () => ServerConnection;
        };
    }): void {
        field_6444 = arg0;
    }
}

// 854 obf: bootstrap.zv._tcl._bcb
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6444.clientParameters.field_2619.value !== undefined) {
        arg0.field_2645[arg0.field_2646++] = field_6444.clientParameters.field_2619.value;
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._tbr._bcb
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6444.field_3417.method_3557();
};

// 854 obf: bootstrap.zv._tbt._bcb
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6444.field_3417.method_3558();
    arg0.field_2643[arg0.field_2644++] = var1;
};

// 854 obf: bootstrap.zv._tbw._bcb
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6444.field_3417.method_3559();
};

// 854 obf: bootstrap.zv._rze._bcb
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    field_6444.field_3417.method_3560(var1);
};

// 854 obf: bootstrap.zv._rzj._bcb
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6444.field_3417.method_3561();
};

// 854 obf: bootstrap.zv._rzi._bcb
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 3;
    arg0.field_2644 -= 2;
    field_6444.field_3417.method_3562(
        arg0.field_2645[arg0.field_2646],
        arg0.field_2645[arg0.field_2646 + 1],
        arg0.field_2643[arg0.field_2644],
        arg0.field_2643[arg0.field_2644 + 1] === 1,
        arg0.field_2645[arg0.field_2646 + 2]
    );
};

// 854 obf: bootstrap.zv._rzr._bcb
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6444.field_3417.method_3563(true);
    field_6444.field_3417.method_3564();
};

// 854 obf: bootstrap.zv._rzl._bcb
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6444.field_3417.method_3565(arg0.field_2643[--arg0.field_2644]);
};

// 854 obf: bootstrap.zv._tcd._bcb
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6444.field_3417.method_3566() ? 1 : 0;
};

// 854 obf: bootstrap.zv._rzf._bcb
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6444.field_3417.method_3567(arg0.field_2645[--arg0.field_2646]);
};

// 854 obf: bootstrap.zv._rzh._bcb
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6444.field_3417.method_3568();
};

// 854 obf: bootstrap.zv._tbv._bcb
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6444.field_3417.method_3569();
    const var1 = field_6444.field_3417.method_3570();
    arg0.field_2645[arg0.field_2646++] = var1 ?? '';
};

// 854 obf: bootstrap.zv._tbu._bcb
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6444.field_3417.method_3571();
};

// 854 obf: bootstrap.zv._rvh._bcb
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2879(JavascriptFunction.field_3368);
};

// 854 obf: bootstrap.zv._rvi._bcb
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_2879(JavascriptFunction.field_3369);
};

// 854 obf: bootstrap.zv._rrk._bcb
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    if (field_6444.getMainState() !== ClientState.field_3397 && field_6444.getMainState() !== ClientState.field_3410) {
        return;
    }
    const var2 = field_6444.field_3052.getLobbyConnection();
    const var3 = var2.method_2435(ClientProt.field_3040);
    var3.packet.method_149((Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var1));
    var3.packet.method_159(var1);
    var2.method_2436(var3);
};

// 854 obf: bootstrap.zv._rrm._bcb
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2645[--arg0.field_2646];
    if (field_6444.getMainState() !== ClientState.field_3397 && field_6444.getMainState() !== ClientState.field_3410) {
        return;
    }
    const var3 = field_6444.field_3052.getLobbyConnection();
    const var4 = var3.method_2435(ClientProt.field_3041);
    var4.packet.method_151(
        (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var1) +
            (Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var2)
    );
    var4.packet.method_159(var1);
    var4.packet.method_159(var2);
    var3.method_2436(var4);
};

// 854 obf: bootstrap.zv._rro._bcb
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_2646 -= 1;
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2643[arg0.field_2644] === 1;
    const var3 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    const var4 = arg0.field_2643[arg0.field_2644 + 2] === 1;
    if (field_6444.getMainState() !== ClientState.field_3397 && field_6444.getMainState() !== ClientState.field_3410) {
        return;
    }
    const var5 = field_6444.field_3052.getLobbyConnection();
    const var6 = var5.method_2435(ClientProt.field_3042);
    var6.packet.method_151((Packet.method_144 as ((arg0: string) => number) & typeof Packet.method_144)(var1) + 1);
    var6.packet.method_159(var1);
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
    var6.packet.method_149(var7);
    var5.method_2436(var6);
};
