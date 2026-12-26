import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';
import { LoginReply } from '../../login/LoginReply';

// 831 obf: bootstrap.bmh.b
let field_7154: {
    // 831 obf: bootstrap._llb
    method_3178: () => unknown;

    // 831 obf: bootstrap._lle
    method_3994: () => void;

    // 831 obf: bootstrap._lku
    method_3988: () => unknown;

    // 831 obf: bootstrap._lkz
    method_3992: () => unknown;

    // 831 obf: bootstrap._lkw
    method_3990: () => unknown;

    // 831 obf: bootstrap._lkv
    method_3989: (arg0: number) => void;

    // 831 obf: bootstrap._lla
    method_3993: (arg0: number) => void;

    // 831 obf: bootstrap._lky
    method_3991: (arg0: number) => void;

    // 831 obf: bootstrap._lkk
    method_3981: () => unknown;

    // 831 obf: bootstrap._lko
    method_3985: () => unknown;

    // 831 obf: bootstrap._lkn
    method_3984: () => unknown;

    // 831 obf: bootstrap._lkl
    method_3982: () => unknown;

    // 831 obf: bootstrap._lkm
    method_3983: () => unknown;

    // 831 obf: bootstrap._llm
    method_3696: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 831 obf: bootstrap._llk
    method_3997: (arg0: unknown, arg1: boolean) => void;

    // 831 obf: bootstrap._llh
    method_3995: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;

    // 831 obf: bootstrap._llp
    method_3922: (arg0: boolean) => void;

    // 831 obf: bootstrap._lks
    method_3987: () => unknown;

    // 831 obf: bootstrap._llg
    method_3695: () => void;

    // 831 obf: bootstrap._lkp
    method_3986: () => unknown;

    // 831 obf: bootstrap._lln
    method_3999: (arg0: number, arg1: unknown, arg2: boolean) => void;

    // 831 obf: bootstrap._llj
    method_3996: (arg0: number, arg1: unknown, arg2: boolean) => void;
};
// 831 obf: bootstrap.bmh.a
let field_7155: {
    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cms
    field_3318: { method_3180: () => ServerConnection };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_3594: { value: unknown } };
    // 831 obf: bootstrap._cmq
    field_4345: { method_3516: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
};

// 831 obf: bootstrap.bmh.c
// 831 obf: bootstrap.bmh
export class Login {
    private constructor() {}

    // 831 obf: bootstrap.bmh._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cjn
        field_3591: {
            method_3178: () => unknown;
            method_3994: () => void;
            method_3988: () => unknown;
            method_3992: () => unknown;
            method_3990: () => unknown;
            method_3989: (arg0: number) => void;
            method_3993: (arg0: number) => void;
            method_3991: (arg0: number) => void;
            method_3981: () => unknown;
            method_3985: () => unknown;
            method_3984: () => unknown;
            method_3982: () => unknown;
            method_3983: () => unknown;
            method_3696: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3997: (arg0: unknown, arg1: boolean) => void;
            method_3995: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_3922: (arg0: boolean) => void;
            method_3987: () => unknown;
            method_3695: () => void;
            method_3986: () => unknown;
            method_3999: (arg0: number, arg1: unknown, arg2: boolean) => void;
            method_3996: (arg0: number, arg1: unknown, arg2: boolean) => void;
        };

        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cms
        field_3318: { method_3180: () => ServerConnection };
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_3594: { value: unknown } };
        // 831 obf: bootstrap._cmq
        field_4345: { method_3516: (arg0: unknown) => unknown; STAGE_WAITING: unknown };
    }): void {
        field_7154 = arg0.field_3591;
        field_7155 = arg0;
    }
}

// 831 obf: bootstrap.re._rxp._bcq
ClientScriptOpCode._login_resetreply.execute = (arg0?: ClientScriptState): void => {
    if (!field_7154.method_3178()) {
        field_7154.method_3994();
    }
};

// 831 obf: bootstrap.re._tas._bcq
ClientScriptOpCode._login_last_transfer_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3988() as number;
    arg0.field_639[arg0.field_640++] = field_7154.method_3992() as number;
    arg0.field_639[arg0.field_640++] = field_7154.method_3990() as number;
    field_7154.method_3989(LoginReply.field_3976);
    field_7154.method_3993(-1);
    field_7154.method_3991(-1);
};

// 831 obf: bootstrap.re._tam._bcq
ClientScriptOpCode.field_622.execute = (arg0: ClientScriptState): void => {
    if (field_7154.method_3981()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._tai._bcq
ClientScriptOpCode._login_disallowresult.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3985() as number;
};

// 831 obf: bootstrap.re._tax._bcq
ClientScriptOpCode._login_disallowtrigger.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3984() as number;
};

// 831 obf: bootstrap.re._szv._bcq
ClientScriptOpCode._login_reply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3982() as number;
};

// 831 obf: bootstrap.re._szx._bcq
ClientScriptOpCode._login_hoptime.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3983() as number;
};

// 831 obf: bootstrap.re._rxe._bcq
ClientScriptOpCode._login_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 3;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    const var3 = arg0.field_641[arg0.field_642 + 2];
    const var4 = arg0.field_639[--arg0.field_640] === 1;
    field_7154.method_3696(var1, var2, var3, var4);
};

// 831 obf: bootstrap.re._rxz._bcq
ClientScriptOpCode._lobby_entergame.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 1;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640] === 1;
    field_7154.method_3997(var1, var2);
};

// 831 obf: bootstrap.re._taj._bcq
ClientScriptOpCode._lobby_entergamereply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3982() as number;
};

// 831 obf: bootstrap.re._ryb._bcq
ClientScriptOpCode._lobby_enterlobby.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 3;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    const var3 = arg0.field_641[arg0.field_642 + 2];
    const var4 = arg0.field_639[--arg0.field_640] === 1;
    field_7154.method_3995(var1, var2, var3, var4);
};

// 831 obf: bootstrap.re._ryc._bcq
ClientScriptOpCode._lobby_leavelobby.execute = (arg0?: ClientScriptState): void => {
    field_7154.method_3922(false);
};

// 831 obf: bootstrap.re._tak._bcq
ClientScriptOpCode._lobby_enterlobbyreply.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3987() as number;
};

// 831 obf: bootstrap.re._szz._bcq
ClientScriptOpCode._login_ban_duration.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        globalThis as typeof globalThis & { field_4346: { method_3980: () => number } }
    ).field_4346.method_3980();
};

// 831 obf: bootstrap.re._ryf._bcq
ClientScriptOpCode._login_cancel.execute = (arg0?: ClientScriptState): void => {
    field_7154.method_3695();
};

// 831 obf: bootstrap.re._rxn._bcq
ClientScriptOpCode._login_continue.execute = (arg0?: ClientScriptState): void => {
    (globalThis as typeof globalThis & { field_4346: { method_4001: () => void } }).field_4346.method_4001();
};

// 831 obf: bootstrap.re._tau._bcq
ClientScriptOpCode._login_inprogress.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3178() ? 1 : 0;
};

// 831 obf: bootstrap.re._taw._bcq
ClientScriptOpCode._login_queue_position.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7154.method_3986() as number;
};

// 831 obf: bootstrap.re._ryh._bcq
ClientScriptOpCode._login_request_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    const var3 = arg0.field_639[arg0.field_640 + 1] === 1;
    field_7154.method_3999(var1, var2, var3);
};

// 831 obf: bootstrap.re._ryj._bcq
ClientScriptOpCode._lobby_enterlobby_social_network.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    const var3 = arg0.field_639[arg0.field_640 + 1] === 1;
    field_7154.method_3996(var1, var2, var3);
};

// 831 obf: bootstrap.re._rxr._bcq
ClientScriptOpCode._resend_uid_passport_request.execute = (arg0?: ClientScriptState) => {
    if (field_7155.getMainState() !== ClientState.field_555 || field_7154.method_3178()) {
        return;
    }
    const var1 = field_7155.field_3318.method_3180();
    const var2 = var1.method_2384(ClientProt.field_3308);
    var1.method_2385(var2);
};

// 831 obf: bootstrap.re._sjs._bcq
ClientScriptOpCode._affiliate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7155.clientParameters.field_3594.value as number;
};

// 831 obf: bootstrap.re._tba._bcq
ClientScriptOpCode._login_accountappeal.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = field_7155.field_4345.method_3516(var1);
    if (var2 === field_7155.field_4345.STAGE_WAITING) {
        arg0.field_642++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = var2 as number;
};
