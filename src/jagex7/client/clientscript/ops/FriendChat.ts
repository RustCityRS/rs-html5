import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.bpr.a
let field_6373: {
    // 855 obf: bootstrap._cka
    method_1149(): {
        getDisplayName(): string;
    };
};
// 855 obf: bootstrap.bpr.b
let field_6374: {
    // 855 obf: bootstrap._icy
    method_3671(): string;

    // 855 obf: bootstrap._ida
    method_3672(): string;

    // 855 obf: bootstrap._idc
    method_3673(): number;

    // 855 obf: bootstrap._ide
    method_3674(): number;

    // 855 obf: bootstrap._idg
    method_3675(): {
        method_1814(): number;
        method_3503(): number;
        method_3676(): string;
        getDisplayName(): string;
    }[];

    // 855 obf: bootstrap._idi
    method_3506(): number;

    // 855 obf: bootstrap._idm
    method_3677(): boolean;

    // 855 obf: bootstrap._ieb
    method_3678(arg1: string): void;

    // 855 obf: bootstrap._iec
    method_3679(arg1: string): void;

    // 855 obf: bootstrap._iee
    method_3680(): void;
};

// 855 obf: bootstrap.bpr.c
// 855 obf: bootstrap.bpr
export const FriendChat: {
    method_1(
        arg0: {
            // 855 obf: bootstrap._cka
            method_1149(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 855 obf: bootstrap._icy
            method_3671(): string;

            // 855 obf: bootstrap._ida
            method_3672(): string;

            // 855 obf: bootstrap._idc
            method_3673(): number;

            // 855 obf: bootstrap._ide
            method_3674(): number;

            // 855 obf: bootstrap._idg
            method_3675(): {
                method_1814(): number;
                method_3503(): number;
                method_3676(): string;
                getDisplayName(): string;
            }[];

            // 855 obf: bootstrap._idi
            method_3506(): number;

            // 855 obf: bootstrap._idm
            method_3677(): boolean;

            // 855 obf: bootstrap._ieb
            method_3678(arg1: string): void;

            // 855 obf: bootstrap._iec
            method_3679(arg1: string): void;

            // 855 obf: bootstrap._iee
            method_3680(): void;
        }
    ): void;
} = {
    // 855 obf: bootstrap.bpr.d
    // 855 obf: bootstrap.bpr._bg
    method_1(
        arg0: {
            // 855 obf: bootstrap._cka
            method_1149(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 855 obf: bootstrap._icy
            method_3671(): string;

            // 855 obf: bootstrap._ida
            method_3672(): string;

            // 855 obf: bootstrap._idc
            method_3673(): number;

            // 855 obf: bootstrap._ide
            method_3674(): number;

            // 855 obf: bootstrap._idg
            method_3675(): {
                method_1814(): number;
                method_3503(): number;
                method_3676(): string;
                getDisplayName(): string;
            }[];

            // 855 obf: bootstrap._idi
            method_3506(): number;

            // 855 obf: bootstrap._idm
            method_3677(): boolean;

            // 855 obf: bootstrap._ieb
            method_3678(arg1: string): void;

            // 855 obf: bootstrap._iec
            method_3679(arg1: string): void;

            // 855 obf: bootstrap._iee
            method_3680(): void;
        }
    ) {
        field_6373 = arg0;
        field_6374 = arg1;
    }
};

// 855 obf: bootstrap.cbk._smr._bbz
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6374.method_3677() ? field_6374.method_3506() : 0;
};

// 855 obf: bootstrap.cbk._smp._bbz
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2760[arg0.field_2761++] = field_6374.method_3677() ? field_6374.method_3671() : '';
};

// 855 obf: bootstrap.cbk._smy._bbz
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6374.method_3677() ? field_6374.method_3674() : -1;
};

// 855 obf: bootstrap.cbk._snj._bbz
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2760[arg0.field_2761++] = field_6374.method_3677() ? field_6374.method_3672() : '';
};

// 855 obf: bootstrap.cbk._smz._bbz
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6374.method_3677() ? field_6374.method_3673() : -1;
};

// 855 obf: bootstrap.cbk._smt._bbz
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506()) {
        arg0.field_2760[arg0.field_2761++] = field_6374.method_3675()[var1].getDisplayName();
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._snv._bbz
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506()) {
        arg0.field_2760[arg0.field_2761++] = field_6374.method_3675()[var1].getDisplayName();
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._smx._bbz
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506()) {
        arg0.field_2758[arg0.field_2759++] = field_6374.method_3675()[var1].method_3503();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._smv._bbz
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506()) {
        arg0.field_2758[arg0.field_2759++] = field_6374.method_3675()[var1].method_1814();
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._snk._bbz
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506()) {
        arg0.field_2760[arg0.field_2761++] = field_6374.method_3675()[var1].method_3676();
    } else {
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._sni._bbz
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6374.method_3677() && var1 >= 0 && var1 < field_6374.method_3506() && field_6374.method_3675()[var1].getDisplayName() === field_6373.method_1149().getDisplayName()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._rrk._bbz
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    field_6374.method_3678(var1);
};

// 855 obf: bootstrap.cbk._rrj._bbz
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    field_6374.method_3679(var1);
};

// 855 obf: bootstrap.cbk._rrm._bbz
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6374.method_3680();
};
