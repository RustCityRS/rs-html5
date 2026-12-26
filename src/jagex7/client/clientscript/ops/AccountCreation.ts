import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { JavascriptFunction } from '../../web/JavascriptFunction';

// 831 obf: bootstrap.bho.a
let field_6466: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_3963: { value: string } };
    // 831 obf: bootstrap._cml
    field_4053: {
        method_3197: () => number;
        method_3198: () => number;
        method_3196: () => number;
        method_3204: (arg0: string) => void;
        method_3189: () => void;
        method_3207: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
        method_3188: (arg0: boolean) => void;
        method_3202: () => void;
        method_3208: (arg0: number) => void;
        method_3187: () => boolean;
        method_3205: (arg0: string) => void;
        method_3206: () => void;
        method_3194: () => number;
        method_3195: () => string;
        method_3191: () => number;
    };

    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3180: () => ServerConnection;
    };
};

// 831 obf: bootstrap.bho.b
// 831 obf: bootstrap.bho
export class AccountCreation {
    private constructor() {}

    // 831 obf: bootstrap.bho._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_3963: { value: string } };
        // 831 obf: bootstrap._cml
        field_4053: {
            method_3197: () => number;
            method_3198: () => number;
            method_3196: () => number;
            method_3204: (arg0: string) => void;
            method_3189: () => void;
            method_3207: (arg0: string, arg1: string, arg2: number, arg3: boolean, arg4: string) => void;
            method_3188: (arg0: boolean) => void;
            method_3202: () => void;
            method_3208: (arg0: number) => void;
            method_3187: () => boolean;
            method_3205: (arg0: string) => void;
            method_3206: () => void;
            method_3194: () => number;
            method_3195: () => string;
            method_3191: () => number;
        };

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3180: () => ServerConnection;
        };
    }): void {
        field_6466 = arg0;
    }
}

// 831 obf: bootstrap.re._taz._bcq
ClientScriptOpCode._create_get_email.execute = (arg0: ClientScriptState): void => {
    if (field_6466.clientParameters.field_3963.value !== undefined) {
        arg0.field_641[arg0.field_642++] = field_6466.clientParameters.field_3963.value;
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._taa._bcq
ClientScriptOpCode._create_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6466.field_4053.method_3197();
};

// 831 obf: bootstrap.re._tad._bcq
ClientScriptOpCode._create_email_validate_reply.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6466.field_4053.method_3198();
    arg0.field_639[arg0.field_640++] = var1;
};

// 831 obf: bootstrap.re._tah._bcq
ClientScriptOpCode._create_connect_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6466.field_4053.method_3196();
};

// 831 obf: bootstrap.re._rxs._bcq
ClientScriptOpCode._create_availablerequest.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    field_6466.field_4053.method_3204(var1);
};

// 831 obf: bootstrap.re._rxx._bcq
ClientScriptOpCode._create_connectrequest.execute = (arg0?: ClientScriptState): void => {
    field_6466.field_4053.method_3189();
};

// 831 obf: bootstrap.re._rxw._bcq
ClientScriptOpCode._create_createrequest.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 3;
    arg0.field_640 -= 2;
    field_6466.field_4053.method_3207(
        arg0.field_641[arg0.field_642],
        arg0.field_641[arg0.field_642 + 1],
        arg0.field_639[arg0.field_640],
        arg0.field_639[arg0.field_640 + 1] === 1,
        arg0.field_641[arg0.field_642 + 2]
    );
};

// 831 obf: bootstrap.re._ryd._bcq
ClientScriptOpCode._create_setunder13.execute = (arg0?: ClientScriptState): void => {
    field_6466.field_4053.method_3188(true);
    field_6466.field_4053.method_3202();
};

// 831 obf: bootstrap.re._rxy._bcq
ClientScriptOpCode._create_step_reached.execute = (arg0: ClientScriptState): void => {
    field_6466.field_4053.method_3208(arg0.field_639[--arg0.field_640]);
};

// 831 obf: bootstrap.re._taq._bcq
ClientScriptOpCode._create_under13.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6466.field_4053.method_3187() ? 1 : 0;
};

// 831 obf: bootstrap.re._rxu._bcq
ClientScriptOpCode._create_name_availablerequest.execute = (arg0: ClientScriptState): void => {
    field_6466.field_4053.method_3205(arg0.field_641[--arg0.field_642]);
};

// 831 obf: bootstrap.re._rxv._bcq
ClientScriptOpCode._create_suggest_name_request.execute = (arg0?: ClientScriptState): void => {
    field_6466.field_4053.method_3206();
};

// 831 obf: bootstrap.re._taf._bcq
ClientScriptOpCode._create_suggest_name_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6466.field_4053.method_3194();
    const var1 = field_6466.field_4053.method_3195();
    arg0.field_641[arg0.field_642++] = var1 ?? '';
};

// 831 obf: bootstrap.re._tae._bcq
ClientScriptOpCode._create_name_validate_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6466.field_4053.method_3191();
};

// 831 obf: bootstrap.re._rty._bcq
ClientScriptOpCode._notify_accountcreated.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_88(JavascriptFunction.field_491);
};

// 831 obf: bootstrap.re._rua._bcq
ClientScriptOpCode._notify_accountcreatestarted.execute = (arg0?: ClientScriptState): void => {
    JavascriptFunction.method_88(JavascriptFunction.field_492);
};

// 831 obf: bootstrap.re._rpw._bcq
ClientScriptOpCode._email_validation_submit_code.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    if (field_6466.getMainState() !== ClientState.field_555 && field_6466.getMainState() !== ClientState.field_556) {
        return;
    }
    const var2 = field_6466.field_3318.method_3180();
    const var3 = var2.method_2384(ClientProt.field_3305);
    var3.packet.method_210((Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var1));
    var3.packet.method_221(var1);
    var2.method_2385(var3);
};

// 831 obf: bootstrap.re._rpx._bcq
ClientScriptOpCode._email_validation_change_address.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_641[--arg0.field_642];
    if (field_6466.getMainState() !== ClientState.field_555 && field_6466.getMainState() !== ClientState.field_556) {
        return;
    }
    const var3 = field_6466.field_3318.method_3180();
    const var4 = var3.method_2384(ClientProt.field_3306);
    var4.packet.method_212(
        (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var1) +
            (Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var2)
    );
    var4.packet.method_221(var1);
    var4.packet.method_221(var2);
    var3.method_2385(var4);
};

// 831 obf: bootstrap.re._rpz._bcq
ClientScriptOpCode._email_validation_add_new_address.execute = (arg0: ClientScriptState) => {
    arg0.field_642 -= 1;
    arg0.field_640 -= 3;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_639[arg0.field_640] === 1;
    const var3 = arg0.field_639[arg0.field_640 + 1] === 1;
    const var4 = arg0.field_639[arg0.field_640 + 2] === 1;
    if (field_6466.getMainState() !== ClientState.field_555 && field_6466.getMainState() !== ClientState.field_556) {
        return;
    }
    const var5 = field_6466.field_3318.method_3180();
    const var6 = var5.method_2384(ClientProt.field_3307);
    var6.packet.method_212((Packet.method_205 as ((arg0: string) => number) & typeof Packet.method_205)(var1) + 1);
    var6.packet.method_221(var1);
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
    var6.packet.method_210(var7);
    var5.method_2385(var6);
};
