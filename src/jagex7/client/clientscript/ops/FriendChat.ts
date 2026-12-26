import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bzm.a
let field_5843: {
    // 780 obf: bootstrap._cjq
    method_1523(): {
        getDisplayName(): string;
    };
};
// 780 obf: bootstrap.bzm.d
let field_5844: {
    // 780 obf: bootstrap._htb
    method_3111(): string;

    // 780 obf: bootstrap._htd
    method_3112(): string;

    // 780 obf: bootstrap._hte
    method_3113(): number;

    // 780 obf: bootstrap._htf
    method_3114(): number;

    // 780 obf: bootstrap._hth
    method_3115(): {
        method_1398(): number;
        method_2804(): number;
        method_3116(): string;
        getDisplayName(): string;
    }[];

    // 780 obf: bootstrap._hti
    method_2809(): number;

    // 780 obf: bootstrap._htk
    method_3117(): boolean;

    // 780 obf: bootstrap._htl
    method_3118(arg1: string): void;

    // 780 obf: bootstrap._htn
    method_3119(arg1: string): void;

    // 780 obf: bootstrap._htp
    method_3120(): void;
};

// 780 obf: bootstrap.bzm.b
// 780 obf: bootstrap.bzm
export const FriendChat: {
    method_7(
        arg0: {
            // 780 obf: bootstrap._cjq
            method_1523(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 780 obf: bootstrap._htb
            method_3111(): string;

            // 780 obf: bootstrap._htd
            method_3112(): string;

            // 780 obf: bootstrap._hte
            method_3113(): number;

            // 780 obf: bootstrap._htf
            method_3114(): number;

            // 780 obf: bootstrap._hth
            method_3115(): {
                method_1398(): number;
                method_2804(): number;
                method_3116(): string;
                getDisplayName(): string;
            }[];

            // 780 obf: bootstrap._hti
            method_2809(): number;

            // 780 obf: bootstrap._htk
            method_3117(): boolean;

            // 780 obf: bootstrap._htl
            method_3118(arg1: string): void;

            // 780 obf: bootstrap._htn
            method_3119(arg1: string): void;

            // 780 obf: bootstrap._htp
            method_3120(): void;
        }
    ): void;
} = {
    // 780 obf: bootstrap.bzm.c
    // 780 obf: bootstrap.bzm._bi
    method_7(
        arg0: {
            // 780 obf: bootstrap._cjq
            method_1523(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 780 obf: bootstrap._htb
            method_3111(): string;

            // 780 obf: bootstrap._htd
            method_3112(): string;

            // 780 obf: bootstrap._hte
            method_3113(): number;

            // 780 obf: bootstrap._htf
            method_3114(): number;

            // 780 obf: bootstrap._hth
            method_3115(): {
                method_1398(): number;
                method_2804(): number;
                method_3116(): string;
                getDisplayName(): string;
            }[];

            // 780 obf: bootstrap._hti
            method_2809(): number;

            // 780 obf: bootstrap._htk
            method_3117(): boolean;

            // 780 obf: bootstrap._htl
            method_3118(arg1: string): void;

            // 780 obf: bootstrap._htn
            method_3119(arg1: string): void;

            // 780 obf: bootstrap._htp
            method_3120(): void;
        }
    ) {
        field_5843 = arg0;
        field_5844 = arg1;
    }
};

// 780 obf: bootstrap.bfm._rjz._bce
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5844.method_3117() ? field_5844.method_2809() : 0;
};

// 780 obf: bootstrap.bfm._rjx._bce
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2000[arg0.field_2001++] = field_5844.method_3117() ? field_5844.method_3111() : '';
};

// 780 obf: bootstrap.bfm._rkh._bce
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5844.method_3117() ? field_5844.method_3114() : -1;
};

// 780 obf: bootstrap.bfm._rks._bce
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2000[arg0.field_2001++] = field_5844.method_3117() ? field_5844.method_3112() : '';
};

// 780 obf: bootstrap.bfm._rki._bce
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5844.method_3117() ? field_5844.method_3113() : -1;
};

// 780 obf: bootstrap.bfm._rkb._bce
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809()) {
        arg0.field_2000[arg0.field_2001++] = field_5844.method_3115()[var1].getDisplayName();
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rle._bce
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809()) {
        arg0.field_2000[arg0.field_2001++] = field_5844.method_3115()[var1].getDisplayName();
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rkf._bce
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809()) {
        arg0.field_1998[arg0.field_1999++] = field_5844.method_3115()[var1].method_2804();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rkd._bce
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809()) {
        arg0.field_1998[arg0.field_1999++] = field_5844.method_3115()[var1].method_1398();
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rku._bce
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809()) {
        arg0.field_2000[arg0.field_2001++] = field_5844.method_3115()[var1].method_3116();
    } else {
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._rkq._bce
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5844.method_3117() && var1 >= 0 && var1 < field_5844.method_2809() && field_5844.method_3115()[var1].getDisplayName() === field_5843.method_1523().getDisplayName()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._qph._bce
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    field_5844.method_3118(var1);
};

// 780 obf: bootstrap.bfm._qpg._bce
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    field_5844.method_3119(var1);
};

// 780 obf: bootstrap.bfm._qpj._bce
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_5844.method_3120();
};
