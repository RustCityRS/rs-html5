import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 855 obf: bootstrap.byt.d
let field_6561: {
    // 855 obf: bootstrap._lkc
    method_3121: () => unknown;

    // 855 obf: bootstrap._lkg
    method_3826: () => void;

    // 855 obf: bootstrap._lju
    method_3827: () => unknown;

    // 855 obf: bootstrap._lka
    method_3828: () => unknown;

    // 855 obf: bootstrap._ljw
    method_3829: () => unknown;

    // 855 obf: bootstrap._ljv
    method_3830: (arg0: number) => void;

    // 855 obf: bootstrap._lkb
    method_3831: (arg0: number) => void;

    // 855 obf: bootstrap._ljy
    method_3832: (arg0: number) => void;

    // 855 obf: bootstrap._ljn
    method_3833: () => unknown;

    // 855 obf: bootstrap._ljm
    method_3834: () => unknown;

    // 855 obf: bootstrap._ljj
    method_3835: () => unknown;

    // 855 obf: bootstrap._ljl
    method_3836: () => unknown;

    // 855 obf: bootstrap._lkp
    method_3837: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 855 obf: bootstrap._lkl
    method_3838: (arg0: unknown, arg1: boolean) => void;

    // 855 obf: bootstrap._lkj
    method_3839: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 855 obf: bootstrap._lks
    method_3620: (arg0: boolean) => void;

    // 855 obf: bootstrap._ljs
    method_3840: () => unknown;

    // 855 obf: bootstrap._lki
    method_3841: () => void;

    // 855 obf: bootstrap._ljp
    method_3842: () => unknown;

    // 855 obf: bootstrap._lkq
    method_3843: (arg0: number, arg1: unknown, arg2: boolean) => void;

    // 855 obf: bootstrap._lkk
    method_3844: (arg0: number, arg1: unknown, arg2: boolean) => void;
};
// 855 obf: bootstrap.byt.a
let field_6562: {
    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._clt
    field_1579: { method_3123: () => ServerConnection };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_3332: { value: unknown } };
    // 855 obf: bootstrap._clr
    field_3934: { method_3845: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 855 obf: bootstrap.byt.b
// 855 obf: bootstrap.byt
export class Login {
    private constructor() {}

    // 855 obf: bootstrap.byt._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cie
        field_3329: {
            method_3121: () => unknown;
            method_3826: () => void;
            method_3827: () => unknown;
            method_3828: () => unknown;
            method_3829: () => unknown;
            method_3830: (arg0: number) => void;
            method_3831: (arg0: number) => void;
            method_3832: (arg0: number) => void;
            method_3833: () => unknown;
            method_3834: () => unknown;
            method_3835: () => unknown;
            method_3836: () => unknown;
            method_3837: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3838: (arg0: unknown, arg1: boolean) => void;
            method_3839: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3620: (arg0: boolean) => void;
            method_3840: () => unknown;
            method_3841: () => void;
            method_3842: () => unknown;
            method_3843: (arg0: number, arg1: unknown, arg2: boolean) => void;
            method_3844: (arg0: number, arg1: unknown, arg2: boolean) => void;
        };

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._clt
        field_1579: { method_3123: () => ServerConnection };
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_3332: { value: unknown } };
        // 855 obf: bootstrap._clr
        field_3934: { method_3845: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6561 = arg0.field_3329;
        field_6562 = arg0;
    }
}

// 855 obf: bootstrap.cbk._ryb._bbz
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6561.method_3121()) {
        field_6561.method_3826();
    }
};

// 855 obf: bootstrap.cbk._tbo._bbz
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3827() as number;
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3828() as number;
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3829() as number;
    field_6561.method_3830(LoginReply.field_3866);
    field_6561.method_3831(-1);
    field_6561.method_3832(-1);
};

// 855 obf: bootstrap.cbk._tbd._bbz
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3833() as number;
};

// 855 obf: bootstrap.cbk._tbr._bbz
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3834() as number;
};

// 855 obf: bootstrap.cbk._tap._bbz
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3835() as number;
};

// 855 obf: bootstrap.cbk._tar._bbz
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3836() as number;
};

// 855 obf: bootstrap.cbk._rxr._bbz
ClientScriptOpCode._login_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 3;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    const var3 = arg0.field_2760[arg0.field_2761 + 2];
    const var4 = arg0.field_2758[--arg0.field_2759] === 1;
    field_6561.method_3837(var1, var2, var3, var4);
};

// 855 obf: bootstrap.cbk._rym._bbz
ClientScriptOpCode._lobby_entergame.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 1;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759] === 1;
    field_6561.method_3838(var1, var2);
};

// 855 obf: bootstrap.cbk._tbf._bbz
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3835() as number;
};

// 855 obf: bootstrap.cbk._ryo._bbz
ClientScriptOpCode._lobby_enterlobby.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 3;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    const var3 = arg0.field_2760[arg0.field_2761 + 2];
    const var4 = arg0.field_2758[--arg0.field_2759] === 1;
    field_6561.method_3839(var1, var2, var3, var4);
};

// 855 obf: bootstrap.cbk._ryq._bbz
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6561.method_3620(false);
};

// 855 obf: bootstrap.cbk._tbh._bbz
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3840() as number;
};

// 855 obf: bootstrap.cbk._tat._bbz
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        globalThis as typeof globalThis & { field_3935: { method_3846: () => number } }
    ).field_3935.method_3846();
};

// 855 obf: bootstrap.cbk._ryu._bbz
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6561.method_3841();
};

// 855 obf: bootstrap.cbk._rya._bbz
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_3935: { method_3847: () => void } }).field_3935.method_3847();
};

// 855 obf: bootstrap.cbk._tbp._bbz
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3121() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tbq._bbz
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6561.method_3842() as number;
};

// 855 obf: bootstrap.cbk._ryw._bbz
ClientScriptOpCode._login_request_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    const var3 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    field_6561.method_3843(var1, var2, var3);
};

// 855 obf: bootstrap.cbk._ryx._bbz
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    const var3 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    field_6561.method_3844(var1, var2, var3);
};

// 855 obf: bootstrap.cbk._ryc._bbz
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6562.getMainState() !== ClientState.field_785 || field_6561.method_3121()) {
        return;
    }
    const var1 = field_6562.field_1579.method_3123();
    const var2 = var1.method_1157(ClientProt.field_1547);
    var1.method_1156(var2);
};

// 855 obf: bootstrap.cbk._skm._bbz
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6562.clientParameters.field_3332.value as number;
};

// 855 obf: bootstrap.cbk._tbv._bbz
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = field_6562.field_3934.method_3845(var1);
    if (var2 === field_6562.field_3934.STAGE_WAITING) {
        arg0.field_2761++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = var2 as number;
};
