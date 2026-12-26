import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.brc.b
let field_6531: {
    // 789 obf: bootstrap._ckb
    method_1784(): {
        getDisplayName(): string;
    };
};
// 789 obf: bootstrap.brc.a
let field_6532: {
    // 789 obf: bootstrap._hut
    method_3788(): string;

    // 789 obf: bootstrap._huu
    method_3789(): string;

    // 789 obf: bootstrap._huv
    method_3790(): number;

    // 789 obf: bootstrap._huw
    method_3791(): number;

    // 789 obf: bootstrap._huy
    method_3792(): {
        method_1397(): number;
        method_2323(): number;
        method_3787(): string;
        getDisplayName(): string;
    }[];

    // 789 obf: bootstrap._hva
    method_2326(): number;

    // 789 obf: bootstrap._hvg
    method_3794(): boolean;

    // 789 obf: bootstrap._hvv
    method_3798(arg1: string): void;

    // 789 obf: bootstrap._hvx
    method_3799(arg1: string): void;

    // 789 obf: bootstrap._hvy
    method_3800(): void;
};

// 789 obf: bootstrap.brc.c
// 789 obf: bootstrap.brc
export const FriendChat: {
    method_27(
        arg0: {
            // 789 obf: bootstrap._ckb
            method_1784(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 789 obf: bootstrap._hut
            method_3788(): string;

            // 789 obf: bootstrap._huu
            method_3789(): string;

            // 789 obf: bootstrap._huv
            method_3790(): number;

            // 789 obf: bootstrap._huw
            method_3791(): number;

            // 789 obf: bootstrap._huy
            method_3792(): {
                method_1397(): number;
                method_2323(): number;
                method_3787(): string;
                getDisplayName(): string;
            }[];

            // 789 obf: bootstrap._hva
            method_2326(): number;

            // 789 obf: bootstrap._hvg
            method_3794(): boolean;

            // 789 obf: bootstrap._hvv
            method_3798(arg1: string): void;

            // 789 obf: bootstrap._hvx
            method_3799(arg1: string): void;

            // 789 obf: bootstrap._hvy
            method_3800(): void;
        }
    ): void;
} = {
    // 789 obf: bootstrap.brc.d
    // 789 obf: bootstrap.brc._bi
    method_27(
        arg0: {
            // 789 obf: bootstrap._ckb
            method_1784(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 789 obf: bootstrap._hut
            method_3788(): string;

            // 789 obf: bootstrap._huu
            method_3789(): string;

            // 789 obf: bootstrap._huv
            method_3790(): number;

            // 789 obf: bootstrap._huw
            method_3791(): number;

            // 789 obf: bootstrap._huy
            method_3792(): {
                method_1397(): number;
                method_2323(): number;
                method_3787(): string;
                getDisplayName(): string;
            }[];

            // 789 obf: bootstrap._hva
            method_2326(): number;

            // 789 obf: bootstrap._hvg
            method_3794(): boolean;

            // 789 obf: bootstrap._hvv
            method_3798(arg1: string): void;

            // 789 obf: bootstrap._hvx
            method_3799(arg1: string): void;

            // 789 obf: bootstrap._hvy
            method_3800(): void;
        }
    ) {
        field_6531 = arg0;
        field_6532 = arg1;
    }
};

// 789 obf: bootstrap.ww._rsr._bbn
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6532.method_3794() ? field_6532.method_2326() : 0;
};

// 789 obf: bootstrap.ww._rsp._bbn
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2155[arg0.field_2156++] = field_6532.method_3794() ? field_6532.method_3788() : '';
};

// 789 obf: bootstrap.ww._rsv._bbn
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6532.method_3794() ? field_6532.method_3791() : -1;
};

// 789 obf: bootstrap.ww._rth._bbn
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2155[arg0.field_2156++] = field_6532.method_3794() ? field_6532.method_3789() : '';
};

// 789 obf: bootstrap.ww._rsx._bbn
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6532.method_3794() ? field_6532.method_3790() : -1;
};

// 789 obf: bootstrap.ww._rss._bbn
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326()) {
        arg0.field_2155[arg0.field_2156++] = field_6532.method_3792()[var1].getDisplayName();
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rtt._bbn
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326()) {
        arg0.field_2155[arg0.field_2156++] = field_6532.method_3792()[var1].getDisplayName();
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rsu._bbn
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326()) {
        arg0.field_2153[arg0.field_2154++] = field_6532.method_3792()[var1].method_2323();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rst._bbn
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326()) {
        arg0.field_2153[arg0.field_2154++] = field_6532.method_3792()[var1].method_1397();
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rti._bbn
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326()) {
        arg0.field_2155[arg0.field_2156++] = field_6532.method_3792()[var1].method_3787();
    } else {
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rtf._bbn
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6532.method_3794() && var1 >= 0 && var1 < field_6532.method_2326() && field_6532.method_3792()[var1].getDisplayName() === field_6531.method_1784().getDisplayName()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._qxr._bbn
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    field_6532.method_3798(var1);
};

// 789 obf: bootstrap.ww._qxq._bbn
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    field_6532.method_3799(var1);
};

// 789 obf: bootstrap.ww._qxt._bbn
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6532.method_3800();
};
