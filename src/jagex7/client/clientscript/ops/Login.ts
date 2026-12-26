import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { class_142 } from '../../../unidentified/class_142';
import { ClientState } from '../../ClientState';

// 780 obf: bootstrap.bhu.b
let field_6448: {
    // 780 obf: bootstrap._kwt
    method_3350: () => unknown;

    // 780 obf: bootstrap._kww
    method_3351: () => void;

    // 780 obf: bootstrap._kwi
    method_3344: () => unknown;

    // 780 obf: bootstrap._kwp
    method_3348: () => unknown;

    // 780 obf: bootstrap._kwl
    method_3346: () => unknown;

    // 780 obf: bootstrap._kwk
    method_3345: (arg0: number) => void;

    // 780 obf: bootstrap._kwr
    method_3349: (arg0: number) => void;

    // 780 obf: bootstrap._kwn
    method_3347: (arg0: number) => void;

    // 780 obf: bootstrap._kvx
    method_3336: () => unknown;

    // 780 obf: bootstrap._kwd
    method_3340: () => unknown;

    // 780 obf: bootstrap._kwc
    method_3339: () => unknown;

    // 780 obf: bootstrap._kvz
    method_3337: () => unknown;

    // 780 obf: bootstrap._kwa
    method_3338: () => unknown;

    // 780 obf: bootstrap._kxg
    method_3357: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap._kxd
    method_3355: () => void;

    // 780 obf: bootstrap._kxa
    method_3353: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap._kxk
    method_3359: (arg0: boolean) => void;

    // 780 obf: bootstrap._kwh
    method_3343: () => unknown;

    // 780 obf: bootstrap._kwy
    method_3352: () => void;

    // 780 obf: bootstrap._kwe
    method_3341: () => unknown;

    // 780 obf: bootstrap._kxi
    method_3358: (arg0: unknown) => void;

    // 780 obf: bootstrap._kxc
    method_3354: (arg0: unknown) => void;
};
// 780 obf: bootstrap.bhu.a
let field_6449: {
    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._clm
    field_2013: { method_3200: () => ServerConnection };
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2011: { value: unknown } };
    // 780 obf: bootstrap._clj
    field_3955: { method_3517: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 780 obf: bootstrap.bhu.c
// 780 obf: bootstrap.bhu
export class Login {
    private constructor() {}

    // 780 obf: bootstrap.bhu._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cia
        field_3755: {
            method_3350: () => unknown;
            method_3351: () => void;
            method_3344: () => unknown;
            method_3348: () => unknown;
            method_3346: () => unknown;
            method_3345: (arg0: number) => void;
            method_3349: (arg0: number) => void;
            method_3347: (arg0: number) => void;
            method_3336: () => unknown;
            method_3340: () => unknown;
            method_3339: () => unknown;
            method_3337: () => unknown;
            method_3338: () => unknown;
            method_3357: (arg0: unknown, arg1: unknown) => void;
            method_3355: () => void;
            method_3353: (arg0: unknown, arg1: unknown) => void;
            method_3359: (arg0: boolean) => void;
            method_3343: () => unknown;
            method_3352: () => void;
            method_3341: () => unknown;
            method_3358: (arg0: unknown) => void;
            method_3354: (arg0: unknown) => void;
        };

        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._clm
        field_2013: { method_3200: () => ServerConnection };
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2011: { value: unknown } };
        // 780 obf: bootstrap._clj
        field_3955: { method_3517: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6448 = arg0.field_3755;
        field_6449 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qvi._bce
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6448.method_3350()) {
        field_6448.method_3351();
    }
};

// 780 obf: bootstrap.bfm._rxp._bce
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3344() as number;
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3348() as number;
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3346() as number;
    field_6448.method_3345(class_142.field_3595);
    field_6448.method_3349(-1);
    field_6448.method_3347(-1);
};

// 780 obf: bootstrap.bfm._rxm._bce
ClientScriptOpCode.field_1982.execute = (arg0: ClientScriptState): void => {
    if (field_6448.method_3336()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rxi._bce
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3340() as number;
};

// 780 obf: bootstrap.bfm._rxt._bce
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3339() as number;
};

// 780 obf: bootstrap.bfm._rwu._bce
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3337() as number;
};

// 780 obf: bootstrap.bfm._rww._bce
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3338() as number;
};

// 780 obf: bootstrap.bfm._qve._bce
ClientScriptOpCode.field_1906.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    field_6448.method_3357(var1, var2);
};

// 780 obf: bootstrap.bfm._qvr._bce
ClientScriptOpCode.field_1907.execute = (arg0?: ClientScriptState): void => {
    field_6448.method_3355();
};

// 780 obf: bootstrap.bfm._rxj._bce
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3337() as number;
};

// 780 obf: bootstrap.bfm._qvt._bce
ClientScriptOpCode.field_1908.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    field_6448.method_3353(var1, var2);
};

// 780 obf: bootstrap.bfm._qvv._bce
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6448.method_3359(false);
};

// 780 obf: bootstrap.bfm._rxk._bce
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3343() as number;
};

// 780 obf: bootstrap.bfm._rwy._bce
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = (
        globalThis as typeof globalThis & { field_3956: { method_3335: () => number } }
    ).field_3956.method_3335();
};

// 780 obf: bootstrap.bfm._qvy._bce
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6448.method_3352();
};

// 780 obf: bootstrap.bfm._qvg._bce
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_3956: { method_3360: () => void } }).field_3956.method_3360();
};

// 780 obf: bootstrap.bfm._rxq._bce
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3350() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rxs._bce
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6448.method_3341() as number;
};

// 780 obf: bootstrap.bfm._qvz._bce
ClientScriptOpCode.field_1909.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_6448.method_3358(var1);
};

// 780 obf: bootstrap.bfm._qwa._bce
ClientScriptOpCode.field_1910.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_6448.method_3354(var1);
};

// 780 obf: bootstrap.bfm._qvk._bce
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6449.getMainState() !== ClientState.field_3076 || field_6448.method_3350()) {
        return;
    }
    const var1 = field_6449.field_2013.method_3200();
    const var2 = var1.method_1557(ClientProt.field_1836);
    var1.method_1558(var2);
};

// 780 obf: bootstrap.bfm._rht._bce
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6449.clientParameters.field_2011.value as number;
};

// 780 obf: bootstrap.bfm._rxx._bce
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6449.field_3955.method_3517(var1);
    if (var2 === field_6449.field_3955.STAGE_WAITING) {
        arg0.field_2001++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = var2 as number;
};
