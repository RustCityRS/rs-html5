import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 854 obf: bootstrap.blg.b
let field_6468: {
    // 854 obf: bootstrap._ljt
    method_2909: () => unknown;

    // 854 obf: bootstrap._ljw
    method_3590: () => void;

    // 854 obf: bootstrap._ljk
    method_3591: () => unknown;

    // 854 obf: bootstrap._ljr
    method_3592: () => unknown;

    // 854 obf: bootstrap._ljo
    method_3593: () => unknown;

    // 854 obf: bootstrap._ljm
    method_3594: (arg0: number) => void;

    // 854 obf: bootstrap._ljs
    method_3595: (arg0: number) => void;

    // 854 obf: bootstrap._ljp
    method_3596: (arg0: number) => void;

    // 854 obf: bootstrap._ljf
    method_3597: () => unknown;

    // 854 obf: bootstrap._ljd
    method_3598: () => unknown;

    // 854 obf: bootstrap._liz
    method_3599: () => unknown;

    // 854 obf: bootstrap._ljb
    method_3600: () => unknown;

    // 854 obf: bootstrap._lkh
    method_2911: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 854 obf: bootstrap._lke
    method_3601: (arg0: unknown, arg1: boolean) => void;

    // 854 obf: bootstrap._lka
    method_3602: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 854 obf: bootstrap._lkl
    method_3450: (arg0: boolean) => void;

    // 854 obf: bootstrap._ljj
    method_3603: () => unknown;

    // 854 obf: bootstrap._ljy
    method_2910: () => void;

    // 854 obf: bootstrap._ljh
    method_3604: () => unknown;

    // 854 obf: bootstrap._lkj
    method_3605: (arg0: number, arg1: unknown, arg2: boolean) => void;

    // 854 obf: bootstrap._lkc
    method_3606: (arg0: number, arg1: unknown, arg2: boolean) => void;
};
// 854 obf: bootstrap.blg.a
let field_6469: {
    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._cmn
    field_3052: { getLobbyConnection: () => ServerConnection };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2598: { value: unknown } };
    // 854 obf: bootstrap._cml
    field_3824: { method_2881: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 854 obf: bootstrap.blg.c
// 854 obf: bootstrap.blg
export class Login {
    private constructor() {}

    // 854 obf: bootstrap.blg._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._civ
        field_3393: {
            method_2909: () => unknown;
            method_3590: () => void;
            method_3591: () => unknown;
            method_3592: () => unknown;
            method_3593: () => unknown;
            method_3594: (arg0: number) => void;
            method_3595: (arg0: number) => void;
            method_3596: (arg0: number) => void;
            method_3597: () => unknown;
            method_3598: () => unknown;
            method_3599: () => unknown;
            method_3600: () => unknown;
            method_2911: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3601: (arg0: unknown, arg1: boolean) => void;
            method_3602: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3450: (arg0: boolean) => void;
            method_3603: () => unknown;
            method_2910: () => void;
            method_3604: () => unknown;
            method_3605: (arg0: number, arg1: unknown, arg2: boolean) => void;
            method_3606: (arg0: number, arg1: unknown, arg2: boolean) => void;
        };

        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cmn
        field_3052: { getLobbyConnection: () => ServerConnection };
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2598: { value: unknown } };
        // 854 obf: bootstrap._cml
        field_3824: { method_2881: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6468 = arg0.field_3393;
        field_6469 = arg0;
    }
}

// 854 obf: bootstrap.zv._rza._bcb
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6468.method_2909()) {
        field_6468.method_3590();
    }
};

// 854 obf: bootstrap.zv._tce._bcb
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3591() as number;
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3592() as number;
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3593() as number;
    field_6468.method_3594(LoginReply.field_3750);
    field_6468.method_3595(-1);
    field_6468.method_3596(-1);
};

// 854 obf: bootstrap.zv._tbx._bcb
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3597() as number;
};

// 854 obf: bootstrap.zv._tcj._bcb
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3598() as number;
};

// 854 obf: bootstrap.zv._tbl._bcb
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3599() as number;
};

// 854 obf: bootstrap.zv._tbn._bcb
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3600() as number;
};

// 854 obf: bootstrap.zv._ryl._bcb
ClientScriptOpCode._login_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 3;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    const var3 = arg0.field_2645[arg0.field_2646 + 2];
    const var4 = arg0.field_2643[--arg0.field_2644] === 1;
    field_6468.method_2911(var1, var2, var3, var4);
};

// 854 obf: bootstrap.zv._rzn._bcb
ClientScriptOpCode._lobby_entergame.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 1;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644] === 1;
    field_6468.method_3601(var1, var2);
};

// 854 obf: bootstrap.zv._tby._bcb
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3599() as number;
};

// 854 obf: bootstrap.zv._rzo._bcb
ClientScriptOpCode._lobby_enterlobby.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 3;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    const var3 = arg0.field_2645[arg0.field_2646 + 2];
    const var4 = arg0.field_2643[--arg0.field_2644] === 1;
    field_6468.method_3602(var1, var2, var3, var4);
};

// 854 obf: bootstrap.zv._rzp._bcb
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6468.method_3450(false);
};

// 854 obf: bootstrap.zv._tca._bcb
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3603() as number;
};

// 854 obf: bootstrap.zv._tbp._bcb
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        globalThis as typeof globalThis & { field_3825: { method_3607: () => number } }
    ).field_3825.method_3607();
};

// 854 obf: bootstrap.zv._rzt._bcb
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6468.method_2910();
};

// 854 obf: bootstrap.zv._ryy._bcb
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_3825: { method_3608: () => void } }).field_3825.method_3608();
};

// 854 obf: bootstrap.zv._tcf._bcb
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_2909() ? 1 : 0;
};

// 854 obf: bootstrap.zv._tch._bcb
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6468.method_3604() as number;
};

// 854 obf: bootstrap.zv._rzu._bcb
ClientScriptOpCode._login_request_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    const var3 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    field_6468.method_3605(var1, var2, var3);
};

// 854 obf: bootstrap.zv._rzv._bcb
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    const var3 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    field_6468.method_3606(var1, var2, var3);
};

// 854 obf: bootstrap.zv._rzc._bcb
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6469.getMainState() !== ClientState.field_3397 || field_6468.method_2909()) {
        return;
    }
    const var1 = field_6469.field_3052.getLobbyConnection();
    const var2 = var1.method_2435(ClientProt.field_3043);
    var1.method_2436(var2);
};

// 854 obf: bootstrap.zv._skz._bcb
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6469.clientParameters.field_2598.value as number;
};

// 854 obf: bootstrap.zv._tcm._bcb
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = field_6469.field_3824.method_2881(var1);
    if (var2 === field_6469.field_3824.STAGE_WAITING) {
        arg0.field_2646++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = var2 as number;
};
