import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 789 obf: bootstrap.bub.d
let field_6527: {
    // 789 obf: bootstrap._laj
    method_2271: () => unknown;

    // 789 obf: bootstrap._lam
    method_2272: () => void;

    // 789 obf: bootstrap._laa
    method_2265: () => unknown;

    // 789 obf: bootstrap._lag
    method_2269: () => unknown;

    // 789 obf: bootstrap._lac
    method_2267: () => unknown;

    // 789 obf: bootstrap._lab
    method_2266: (arg0: number) => void;

    // 789 obf: bootstrap._lah
    method_2270: (arg0: number) => void;

    // 789 obf: bootstrap._lae
    method_2268: (arg0: number) => void;

    // 789 obf: bootstrap._kzq
    method_2257: () => unknown;

    // 789 obf: bootstrap._kzv
    method_2261: () => unknown;

    // 789 obf: bootstrap._kzu
    method_2260: () => unknown;

    // 789 obf: bootstrap._kzr
    method_2258: () => unknown;

    // 789 obf: bootstrap._kzs
    method_2259: () => unknown;

    // 789 obf: bootstrap._lav
    method_2278: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap._las
    method_2276: () => void;

    // 789 obf: bootstrap._lap
    method_2274: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap._laz
    method_2280: (arg0: boolean) => void;

    // 789 obf: bootstrap._kzz
    method_2264: () => unknown;

    // 789 obf: bootstrap._lan
    method_2273: () => void;

    // 789 obf: bootstrap._kzw
    method_2262: () => unknown;

    // 789 obf: bootstrap._lax
    method_2279: (arg0: unknown) => void;

    // 789 obf: bootstrap._lar
    method_2275: (arg0: unknown) => void;
};
// 789 obf: bootstrap.bub.a
let field_6528: {
    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._clq
    field_2370: { method_2227: () => ServerConnection };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2499: { value: unknown } };
    // 789 obf: bootstrap._clm
    field_4149: { method_3874: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 789 obf: bootstrap.bub.b
// 789 obf: bootstrap.bub
export class Login {
    private constructor() {}

    // 789 obf: bootstrap.bub._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cig
        field_3255: {
            method_2271: () => unknown;
            method_2272: () => void;
            method_2265: () => unknown;
            method_2269: () => unknown;
            method_2267: () => unknown;
            method_2266: (arg0: number) => void;
            method_2270: (arg0: number) => void;
            method_2268: (arg0: number) => void;
            method_2257: () => unknown;
            method_2261: () => unknown;
            method_2260: () => unknown;
            method_2258: () => unknown;
            method_2259: () => unknown;
            method_2278: (arg0: unknown, arg1: unknown) => void;
            method_2276: () => void;
            method_2274: (arg0: unknown, arg1: unknown) => void;
            method_2280: (arg0: boolean) => void;
            method_2264: () => unknown;
            method_2273: () => void;
            method_2262: () => unknown;
            method_2279: (arg0: unknown) => void;
            method_2275: (arg0: unknown) => void;
        };

        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._clq
        field_2370: { method_2227: () => ServerConnection };
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2499: { value: unknown } };
        // 789 obf: bootstrap._clm
        field_4149: { method_3874: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_6527 = arg0.field_3255;
        field_6528 = arg0;
    }
}

// 789 obf: bootstrap.ww._rea._bbn
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_6527.method_2271()) {
        field_6527.method_2272();
    }
};

// 789 obf: bootstrap.ww._shv._bbn
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2265() as number;
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2269() as number;
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2267() as number;
    field_6527.method_2266(LoginReply.field_2379);
    field_6527.method_2270(-1);
    field_6527.method_2268(-1);
};

// 789 obf: bootstrap.ww._shp._bbn
ClientScriptOpCode.field_2134.execute = (arg0: ClientScriptState): void => {
    if (field_6527.method_2257()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._shk._bbn
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2261() as number;
};

// 789 obf: bootstrap.ww._sia._bbn
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2260() as number;
};

// 789 obf: bootstrap.ww._sgx._bbn
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2258() as number;
};

// 789 obf: bootstrap.ww._sgz._bbn
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2259() as number;
};

// 789 obf: bootstrap.ww._rdx._bbn
ClientScriptOpCode.field_2069.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    field_6527.method_2278(var1, var2);
};

// 789 obf: bootstrap.ww._rem._bbn
ClientScriptOpCode.field_2070.execute = (arg0?: ClientScriptState): void => {
    field_6527.method_2276();
};

// 789 obf: bootstrap.ww._shl._bbn
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2258() as number;
};

// 789 obf: bootstrap.ww._ren._bbn
ClientScriptOpCode.field_2071.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    field_6527.method_2274(var1, var2);
};

// 789 obf: bootstrap.ww._rep._bbn
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_6527.method_2280(false);
};

// 789 obf: bootstrap.ww._shn._bbn
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2264() as number;
};

// 789 obf: bootstrap.ww._shb._bbn
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = (
        globalThis as typeof globalThis & { field_4150: { method_2256: () => number } }
    ).field_4150.method_2256();
};

// 789 obf: bootstrap.ww._reu._bbn
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6527.method_2273();
};

// 789 obf: bootstrap.ww._rdy._bbn
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_4150: { method_2282: () => void } }).field_4150.method_2282();
};

// 789 obf: bootstrap.ww._shx._bbn
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2271() ? 1 : 0;
};

// 789 obf: bootstrap.ww._shy._bbn
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6527.method_2262() as number;
};

// 789 obf: bootstrap.ww._rew._bbn
ClientScriptOpCode.field_2072.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6527.method_2279(var1);
};

// 789 obf: bootstrap.ww._rex._bbn
ClientScriptOpCode.field_2073.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6527.method_2275(var1);
};

// 789 obf: bootstrap.ww._reb._bbn
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_6528.getMainState() !== ClientState.field_2239 || field_6527.method_2271()) {
        return;
    }
    const var1 = field_6528.field_2370.method_2227();
    const var2 = var1.method_2082(ClientProt.field_2362);
    var1.method_2083(var2);
};

// 789 obf: bootstrap.ww._rqm._bbn
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6528.clientParameters.field_2499.value as number;
};

// 789 obf: bootstrap.ww._sid._bbn
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6528.field_4149.method_3874(var1);
    if (var2 === field_6528.field_4149.STAGE_WAITING) {
        arg0.field_2156++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = var2 as number;
};
