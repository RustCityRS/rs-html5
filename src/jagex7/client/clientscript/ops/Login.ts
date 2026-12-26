import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 822 obf: bootstrap.byq.b
let field_6672: {
    // 822 obf: bootstrap._lfb
    method_3413: () => unknown;

    // 822 obf: bootstrap._lfe
    method_3897: () => void;

    // 822 obf: bootstrap._ler
    method_3898: () => unknown;

    // 822 obf: bootstrap._ley
    method_3899: () => unknown;

    // 822 obf: bootstrap._lev
    method_3900: () => unknown;

    // 822 obf: bootstrap._leu
    method_3901: (arg0: number) => void;

    // 822 obf: bootstrap._lfa
    method_3902: (arg0: number) => void;

    // 822 obf: bootstrap._lew
    method_3903: (arg0: number) => void;

    // 822 obf: bootstrap._led
    method_3904: () => unknown;

    // 822 obf: bootstrap._lej
    method_3905: () => unknown;

    // 822 obf: bootstrap._lei
    method_3906: () => unknown;

    // 822 obf: bootstrap._lef
    method_3907: () => unknown;

    // 822 obf: bootstrap._leh
    method_3908: () => unknown;

    // 822 obf: bootstrap._lfp
    method_2165: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 822 obf: bootstrap._lfl
    method_3909: (arg0: unknown, arg1: boolean) => void;

    // 822 obf: bootstrap._lfi
    method_3910: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 822 obf: bootstrap._lfs
    method_3372: (arg0: boolean) => void;

    // 822 obf: bootstrap._lep
    method_3911: () => unknown;

    // 822 obf: bootstrap._lfg
    method_3912: () => void;

    // 822 obf: bootstrap._lek
    method_3913: () => unknown;

    // 822 obf: bootstrap._lfr
    method_3914: (arg0: number, arg1: unknown, arg2: boolean) => void;

    // 822 obf: bootstrap._lfk
    method_3915: (arg0: number, arg1: unknown, arg2: boolean) => void;
};
// 822 obf: bootstrap.byq.a
let field_6673: {
    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._clv
    field_2356: { method_2086: () => ServerConnection };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2565: { value: unknown } };
    // 822 obf: bootstrap._cls
    field_4085: { method_2160: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 822 obf: bootstrap.byq.c
// 822 obf: bootstrap.byq
export class Login {
    private constructor() {}

    // 822 obf: bootstrap.byq._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cik
        field_2578: {
            method_3413: () => unknown;
            method_3897: () => void;
            method_3898: () => unknown;
            method_3899: () => unknown;
            method_3900: () => unknown;
            method_3901: (arg0: number) => void;
            method_3902: (arg0: number) => void;
            method_3903: (arg0: number) => void;
            method_3904: () => unknown;
            method_3905: () => unknown;
            method_3906: () => unknown;
            method_3907: () => unknown;
            method_3908: () => unknown;
            method_2165: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3909: (arg0: unknown, arg1: boolean) => void;
            method_3910: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3372: (arg0: boolean) => void;
            method_3911: () => unknown;
            method_3912: () => void;
            method_3913: () => unknown;
            method_3914: (arg0: number, arg1: unknown, arg2: boolean) => void;
            method_3915: (arg0: number, arg1: unknown, arg2: boolean) => void;
        };

        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._clv
        field_2356: { method_2086: () => ServerConnection };
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2565: { value: unknown } };
        // 822 obf: bootstrap._cls
        field_4085: { method_2160: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6672 = arg0.field_2578;
        field_6673 = arg0;
    }
}

// 822 obf: bootstrap.wt._rol._bcg
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6672.method_3413()) {
        field_6672.method_3897();
    }
};

// 822 obf: bootstrap.wt._srh._bcg
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3898() as number;
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3899() as number;
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3900() as number;
    field_6672.method_3901(LoginReply.field_3862);
    field_6672.method_3902(-1);
    field_6672.method_3903(-1);
};

// 822 obf: bootstrap.wt._sra._bcg
ClientScriptOpCode.field_2663.execute = (arg0: ClientScriptState): void => {
    if (field_6672.method_3904()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sqv._bcg
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3905() as number;
};

// 822 obf: bootstrap.wt._srl._bcg
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3906() as number;
};

// 822 obf: bootstrap.wt._sqi._bcg
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3907() as number;
};

// 822 obf: bootstrap.wt._sqk._bcg
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3908() as number;
};

// 822 obf: bootstrap.wt._rod._bcg
ClientScriptOpCode._login_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 3;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    const var3 = arg0.field_2681[arg0.field_2682 + 2];
    const var4 = arg0.field_2679[--arg0.field_2680] === 1;
    field_6672.method_2165(var1, var2, var3, var4);
};

// 822 obf: bootstrap.wt._rpa._bcg
ClientScriptOpCode._lobby_entergame.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 1;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680] === 1;
    field_6672.method_3909(var1, var2);
};

// 822 obf: bootstrap.wt._sqw._bcg
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3907() as number;
};

// 822 obf: bootstrap.wt._rpc._bcg
ClientScriptOpCode._lobby_enterlobby.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 3;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    const var3 = arg0.field_2681[arg0.field_2682 + 2];
    const var4 = arg0.field_2679[--arg0.field_2680] === 1;
    field_6672.method_3910(var1, var2, var3, var4);
};

// 822 obf: bootstrap.wt._rpe._bcg
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6672.method_3372(false);
};

// 822 obf: bootstrap.wt._sqy._bcg
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3911() as number;
};

// 822 obf: bootstrap.wt._sqm._bcg
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        globalThis as typeof globalThis & { field_4086: { method_3916: () => number } }
    ).field_4086.method_3916();
};

// 822 obf: bootstrap.wt._rph._bcg
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6672.method_3912();
};

// 822 obf: bootstrap.wt._rok._bcg
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_4086: { method_3917: () => void } }).field_4086.method_3917();
};

// 822 obf: bootstrap.wt._sri._bcg
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3413() ? 1 : 0;
};

// 822 obf: bootstrap.wt._srk._bcg
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6672.method_3913() as number;
};

// 822 obf: bootstrap.wt._rpi._bcg
ClientScriptOpCode._login_request_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    const var3 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    field_6672.method_3914(var1, var2, var3);
};

// 822 obf: bootstrap.wt._rpk._bcg
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    const var3 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    field_6672.method_3915(var1, var2, var3);
};

// 822 obf: bootstrap.wt._ron._bcg
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6673.getMainState() !== ClientState.field_3248 || field_6672.method_3413()) {
        return;
    }
    const var1 = field_6673.field_2356.method_2086();
    const var2 = var1.method_2087(ClientProt.field_2014);
    var1.method_2088(var2);
};

// 822 obf: bootstrap.wt._sau._bcg
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6673.clientParameters.field_2565.value as number;
};

// 822 obf: bootstrap.wt._sro._bcg
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = field_6673.field_4085.method_2160(var1);
    if (var2 === field_6673.field_4085.STAGE_WAITING) {
        arg0.field_2682++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = var2 as number;
};
