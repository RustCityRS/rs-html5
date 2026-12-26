import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { class_11 } from '../../../unidentified/class_11';
import { ClientState } from '../../ClientState';

// 783 obf: bootstrap.bq.c
let field_6614: {
    // 783 obf: bootstrap._kwe
    method_2878: () => unknown;

    // 783 obf: bootstrap._kwi
    method_2879: () => void;

    // 783 obf: bootstrap._kvw
    method_2872: () => unknown;

    // 783 obf: bootstrap._kwb
    method_2876: () => unknown;

    // 783 obf: bootstrap._kvz
    method_2874: () => unknown;

    // 783 obf: bootstrap._kvx
    method_2873: (arg0: number) => void;

    // 783 obf: bootstrap._kwd
    method_2877: (arg0: number) => void;

    // 783 obf: bootstrap._kwa
    method_2875: (arg0: number) => void;

    // 783 obf: bootstrap._kvk
    method_2864: () => unknown;

    // 783 obf: bootstrap._kvp
    method_2868: () => unknown;

    // 783 obf: bootstrap._kvn
    method_2867: () => unknown;

    // 783 obf: bootstrap._kvl
    method_2865: () => unknown;

    // 783 obf: bootstrap._kvm
    method_2866: () => unknown;

    // 783 obf: bootstrap._kwu
    method_2247: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap._kwq
    method_2883: () => void;

    // 783 obf: bootstrap._kwm
    method_2881: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap._kww
    method_2886: (arg0: boolean) => void;

    // 783 obf: bootstrap._kvu
    method_2871: () => unknown;

    // 783 obf: bootstrap._kwk
    method_2880: () => void;

    // 783 obf: bootstrap._kvq
    method_2869: () => unknown;

    // 783 obf: bootstrap._kwv
    method_2885: (arg0: unknown) => void;

    // 783 obf: bootstrap._kwo
    method_2882: (arg0: unknown) => void;
};
// 783 obf: bootstrap.bq.a
let field_6615: {
    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._clb
    field_2649: { method_2171: () => ServerConnection };
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2272: { value: unknown } };
    // 783 obf: bootstrap._cky
    field_4086: { method_1951: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 783 obf: bootstrap.bq.b
// 783 obf: bootstrap.bq
export class Login {
    private constructor() {}

    // 783 obf: bootstrap.bq._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._chp
        field_2675: {
            method_2878: () => unknown;
            method_2879: () => void;
            method_2872: () => unknown;
            method_2876: () => unknown;
            method_2874: () => unknown;
            method_2873: (arg0: number) => void;
            method_2877: (arg0: number) => void;
            method_2875: (arg0: number) => void;
            method_2864: () => unknown;
            method_2868: () => unknown;
            method_2867: () => unknown;
            method_2865: () => unknown;
            method_2866: () => unknown;
            method_2247: (arg0: unknown, arg1: unknown) => void;
            method_2883: () => void;
            method_2881: (arg0: unknown, arg1: unknown) => void;
            method_2886: (arg0: boolean) => void;
            method_2871: () => unknown;
            method_2880: () => void;
            method_2869: () => unknown;
            method_2885: (arg0: unknown) => void;
            method_2882: (arg0: unknown) => void;
        };

        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clb
        field_2649: { method_2171: () => ServerConnection };
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2272: { value: unknown } };
        // 783 obf: bootstrap._cky
        field_4086: { method_1951: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6614 = arg0.field_2675;
        field_6615 = arg0;
    }
}

// 783 obf: bootstrap.bfl._qwb._bbq
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6614.method_2878()) {
        field_6614.method_2879();
    }
};

// 783 obf: bootstrap.bfl._rym._bbq
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2872() as number;
    arg0.field_822[arg0.field_823++] = field_6614.method_2876() as number;
    arg0.field_822[arg0.field_823++] = field_6614.method_2874() as number;
    field_6614.method_2873(class_11.field_3135);
    field_6614.method_2877(-1);
    field_6614.method_2875(-1);
};

// 783 obf: bootstrap.bfl._ryi._bbq
ClientScriptOpCode.field_804.execute = (arg0: ClientScriptState): void => {
    if (field_6614.method_2864()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._ryd._bbq
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2868() as number;
};

// 783 obf: bootstrap.bfl._ryr._bbq
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2867() as number;
};

// 783 obf: bootstrap.bfl._rxr._bbq
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2865() as number;
};

// 783 obf: bootstrap.bfl._rxt._bbq
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2866() as number;
};

// 783 obf: bootstrap.bfl._qvz._bbq
ClientScriptOpCode.field_728.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    field_6614.method_2247(var1, var2);
};

// 783 obf: bootstrap.bfl._qwo._bbq
ClientScriptOpCode.field_729.execute = (arg0?: ClientScriptState): void => {
    field_6614.method_2883();
};

// 783 obf: bootstrap.bfl._rye._bbq
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2865() as number;
};

// 783 obf: bootstrap.bfl._qwp._bbq
ClientScriptOpCode.field_730.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    field_6614.method_2881(var1, var2);
};

// 783 obf: bootstrap.bfl._qwq._bbq
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6614.method_2886(false);
};

// 783 obf: bootstrap.bfl._ryg._bbq
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2871() as number;
};

// 783 obf: bootstrap.bfl._rxu._bbq
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = (
        globalThis as typeof globalThis & { field_4087: { method_2863: () => number } }
    ).field_4087.method_2863();
};

// 783 obf: bootstrap.bfl._qwt._bbq
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6614.method_2880();
};

// 783 obf: bootstrap.bfl._qwa._bbq
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_4087: { method_2887: () => void } }).field_4087.method_2887();
};

// 783 obf: bootstrap.bfl._ryo._bbq
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2878() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._ryp._bbq
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6614.method_2869() as number;
};

// 783 obf: bootstrap.bfl._qwu._bbq
ClientScriptOpCode.field_731.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6614.method_2885(var1);
};

// 783 obf: bootstrap.bfl._qww._bbq
ClientScriptOpCode.field_732.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6614.method_2882(var1);
};

// 783 obf: bootstrap.bfl._qwd._bbq
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6615.getMainState() !== ClientState.field_3065 || field_6614.method_2878()) {
        return;
    }
    const var1 = field_6615.field_2649.method_2171();
    const var2 = var1.method_2172(ClientProt.field_2478);
    var1.method_2173(var2);
};

// 783 obf: bootstrap.bfl._rio._bbq
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6615.clientParameters.field_2272.value as number;
};

// 783 obf: bootstrap.bfl._ryv._bbq
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_6615.field_4086.method_1951(var1);
    if (var2 === field_6615.field_4086.STAGE_WAITING) {
        arg0.field_825++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = var2 as number;
};
