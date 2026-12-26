import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bel.b
let field_6688: {
    // 783 obf: bootstrap._cjd
    method_1744(): {
        getDisplayName(): string;
    };
};
// 783 obf: bootstrap.bel.a
let field_6689: {
    // 783 obf: bootstrap._hsg
    method_3870(): string;

    // 783 obf: bootstrap._hsh
    method_3871(): string;

    // 783 obf: bootstrap._hsj
    method_3872(): number;

    // 783 obf: bootstrap._hsm
    method_3873(): number;

    // 783 obf: bootstrap._hsn
    method_3874(): {
        method_1632(): number;
        method_2908(): number;
        method_3815(): string;
        getDisplayName(): string;
    }[];

    // 783 obf: bootstrap._hsp
    method_2936(): number;

    // 783 obf: bootstrap._hss
    method_3876(): boolean;

    // 783 obf: bootstrap._hst
    method_3877(arg1: string): void;

    // 783 obf: bootstrap._hsu
    method_3878(arg1: string): void;

    // 783 obf: bootstrap._hsw
    method_3879(): void;
};

// 783 obf: bootstrap.bel.c
// 783 obf: bootstrap.bel
export const FriendChat: {
    method_1(
        arg0: {
            // 783 obf: bootstrap._cjd
            method_1744(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 783 obf: bootstrap._hsg
            method_3870(): string;

            // 783 obf: bootstrap._hsh
            method_3871(): string;

            // 783 obf: bootstrap._hsj
            method_3872(): number;

            // 783 obf: bootstrap._hsm
            method_3873(): number;

            // 783 obf: bootstrap._hsn
            method_3874(): {
                method_1632(): number;
                method_2908(): number;
                method_3815(): string;
                getDisplayName(): string;
            }[];

            // 783 obf: bootstrap._hsp
            method_2936(): number;

            // 783 obf: bootstrap._hss
            method_3876(): boolean;

            // 783 obf: bootstrap._hst
            method_3877(arg1: string): void;

            // 783 obf: bootstrap._hsu
            method_3878(arg1: string): void;

            // 783 obf: bootstrap._hsw
            method_3879(): void;
        }
    ): void;
} = {
    // 783 obf: bootstrap.bel.d
    // 783 obf: bootstrap.bel._bg
    method_1(
        arg0: {
            // 783 obf: bootstrap._cjd
            method_1744(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 783 obf: bootstrap._hsg
            method_3870(): string;

            // 783 obf: bootstrap._hsh
            method_3871(): string;

            // 783 obf: bootstrap._hsj
            method_3872(): number;

            // 783 obf: bootstrap._hsm
            method_3873(): number;

            // 783 obf: bootstrap._hsn
            method_3874(): {
                method_1632(): number;
                method_2908(): number;
                method_3815(): string;
                getDisplayName(): string;
            }[];

            // 783 obf: bootstrap._hsp
            method_2936(): number;

            // 783 obf: bootstrap._hss
            method_3876(): boolean;

            // 783 obf: bootstrap._hst
            method_3877(arg1: string): void;

            // 783 obf: bootstrap._hsu
            method_3878(arg1: string): void;

            // 783 obf: bootstrap._hsw
            method_3879(): void;
        }
    ) {
        field_6688 = arg0;
        field_6689 = arg1;
    }
};

// 783 obf: bootstrap.bfl._rks._bbq
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6689.method_3876() ? field_6689.method_2936() : 0;
};

// 783 obf: bootstrap.bfl._rkr._bbq
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_824[arg0.field_825++] = field_6689.method_3876() ? field_6689.method_3870() : '';
};

// 783 obf: bootstrap.bfl._rkx._bbq
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6689.method_3876() ? field_6689.method_3873() : -1;
};

// 783 obf: bootstrap.bfl._rlh._bbq
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_824[arg0.field_825++] = field_6689.method_3876() ? field_6689.method_3871() : '';
};

// 783 obf: bootstrap.bfl._rkz._bbq
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6689.method_3876() ? field_6689.method_3872() : -1;
};

// 783 obf: bootstrap.bfl._rku._bbq
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936()) {
        arg0.field_824[arg0.field_825++] = field_6689.method_3874()[var1].getDisplayName();
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rlq._bbq
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936()) {
        arg0.field_824[arg0.field_825++] = field_6689.method_3874()[var1].getDisplayName();
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rkw._bbq
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936()) {
        arg0.field_822[arg0.field_823++] = field_6689.method_3874()[var1].method_2908();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rkv._bbq
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936()) {
        arg0.field_822[arg0.field_823++] = field_6689.method_3874()[var1].method_1632();
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rli._bbq
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936()) {
        arg0.field_824[arg0.field_825++] = field_6689.method_3874()[var1].method_3815();
    } else {
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._rlg._bbq
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6689.method_3876() && var1 >= 0 && var1 < field_6689.method_2936() && field_6689.method_3874()[var1].getDisplayName() === field_6688.method_1744().getDisplayName()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._qpi._bbq
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    field_6689.method_3877(var1);
};

// 783 obf: bootstrap.bfl._qpg._bbq
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    field_6689.method_3878(var1);
};

// 783 obf: bootstrap.bfl._qpj._bbq
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6689.method_3879();
};
