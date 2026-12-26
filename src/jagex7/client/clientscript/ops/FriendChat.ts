import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.rr.b
let field_6500: {
    // 822 obf: bootstrap._cke
    method_1809(): {
        getDisplayName(): string;
    };
};
// 822 obf: bootstrap.rr.a
let field_6501: {
    // 822 obf: bootstrap._hze
    method_3510(): string;

    // 822 obf: bootstrap._hzf
    method_3511(): string;

    // 822 obf: bootstrap._hzg
    method_3512(): number;

    // 822 obf: bootstrap._hzh
    method_3513(): number;

    // 822 obf: bootstrap._hzj
    method_3514(): {
        method_1634(): number;
        method_2191(): number;
        method_3509(): string;
        getDisplayName(): string;
    }[];

    // 822 obf: bootstrap._hzk
    method_2185(): number;

    // 822 obf: bootstrap._hzq
    method_3516(): boolean;

    // 822 obf: bootstrap._iaj
    method_3522(arg1: string): void;

    // 822 obf: bootstrap._ial
    method_3523(arg1: string): void;

    // 822 obf: bootstrap._iam
    method_3524(): void;
};

// 822 obf: bootstrap.rr.c
// 822 obf: bootstrap.rr
export const FriendChat: {
    method_1(
        arg0: {
            // 822 obf: bootstrap._cke
            method_1809(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 822 obf: bootstrap._hze
            method_3510(): string;

            // 822 obf: bootstrap._hzf
            method_3511(): string;

            // 822 obf: bootstrap._hzg
            method_3512(): number;

            // 822 obf: bootstrap._hzh
            method_3513(): number;

            // 822 obf: bootstrap._hzj
            method_3514(): {
                method_1634(): number;
                method_2191(): number;
                method_3509(): string;
                getDisplayName(): string;
            }[];

            // 822 obf: bootstrap._hzk
            method_2185(): number;

            // 822 obf: bootstrap._hzq
            method_3516(): boolean;

            // 822 obf: bootstrap._iaj
            method_3522(arg1: string): void;

            // 822 obf: bootstrap._ial
            method_3523(arg1: string): void;

            // 822 obf: bootstrap._iam
            method_3524(): void;
        }
    ): void;
} = {
    // 822 obf: bootstrap.rr.d
    // 822 obf: bootstrap.rr._bg
    method_1(
        arg0: {
            // 822 obf: bootstrap._cke
            method_1809(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 822 obf: bootstrap._hze
            method_3510(): string;

            // 822 obf: bootstrap._hzf
            method_3511(): string;

            // 822 obf: bootstrap._hzg
            method_3512(): number;

            // 822 obf: bootstrap._hzh
            method_3513(): number;

            // 822 obf: bootstrap._hzj
            method_3514(): {
                method_1634(): number;
                method_2191(): number;
                method_3509(): string;
                getDisplayName(): string;
            }[];

            // 822 obf: bootstrap._hzk
            method_2185(): number;

            // 822 obf: bootstrap._hzq
            method_3516(): boolean;

            // 822 obf: bootstrap._iaj
            method_3522(arg1: string): void;

            // 822 obf: bootstrap._ial
            method_3523(arg1: string): void;

            // 822 obf: bootstrap._iam
            method_3524(): void;
        }
    ) {
        field_6500 = arg0;
        field_6501 = arg1;
    }
};

// 822 obf: bootstrap.wt._scw._bcg
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6501.method_3516() ? field_6501.method_2185() : 0;
};

// 822 obf: bootstrap.wt._scv._bcg
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2681[arg0.field_2682++] = field_6501.method_3516() ? field_6501.method_3510() : '';
};

// 822 obf: bootstrap.wt._sdc._bcg
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6501.method_3516() ? field_6501.method_3513() : -1;
};

// 822 obf: bootstrap.wt._sdk._bcg
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2681[arg0.field_2682++] = field_6501.method_3516() ? field_6501.method_3511() : '';
};

// 822 obf: bootstrap.wt._sdd._bcg
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6501.method_3516() ? field_6501.method_3512() : -1;
};

// 822 obf: bootstrap.wt._scx._bcg
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185()) {
        arg0.field_2681[arg0.field_2682++] = field_6501.method_3514()[var1].getDisplayName();
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdu._bcg
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185()) {
        arg0.field_2681[arg0.field_2682++] = field_6501.method_3514()[var1].getDisplayName();
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdb._bcg
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185()) {
        arg0.field_2679[arg0.field_2680++] = field_6501.method_3514()[var1].method_2191();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._scz._bcg
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185()) {
        arg0.field_2679[arg0.field_2680++] = field_6501.method_3514()[var1].method_1634();
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._sdm._bcg
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185()) {
        arg0.field_2681[arg0.field_2682++] = field_6501.method_3514()[var1].method_3509();
    } else {
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sdi._bcg
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6501.method_3516() && var1 >= 0 && var1 < field_6501.method_2185() && field_6501.method_3514()[var1].getDisplayName() === field_6500.method_1809().getDisplayName()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._rhr._bcg
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    field_6501.method_3522(var1);
};

// 822 obf: bootstrap.wt._rhq._bcg
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    field_6501.method_3523(var1);
};

// 822 obf: bootstrap.wt._rhs._bcg
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6501.method_3524();
};
