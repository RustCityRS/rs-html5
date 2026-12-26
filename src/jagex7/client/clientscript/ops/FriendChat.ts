import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bpy.a
let field_6440: {
    // 831 obf: bootstrap._clb
    method_1810(): {
        getDisplayName(): string;
    };
};
// 831 obf: bootstrap.bpy.c
let field_6441: {
    // 831 obf: bootstrap._iew
    method_3625(): string;

    // 831 obf: bootstrap._iey
    method_3626(): string;

    // 831 obf: bootstrap._iez
    method_3627(): number;

    // 831 obf: bootstrap._ifa
    method_3628(): number;

    // 831 obf: bootstrap._ifc
    method_2363(): {
        method_1641(): number;
        method_2600(): number;
        method_3629(): string;
        getDisplayName(): string;
    }[];

    // 831 obf: bootstrap._ife
    method_2362(): number;

    // 831 obf: bootstrap._ifi
    method_2361(): boolean;

    // 831 obf: bootstrap._ifx
    method_3630(arg1: string): void;

    // 831 obf: bootstrap._ify
    method_3631(arg1: string): void;

    // 831 obf: bootstrap._iga
    method_3632(): void;
};

// 831 obf: bootstrap.bpy.b
// 831 obf: bootstrap.bpy
export const FriendChat: {
    method_21(
        arg0: {
            // 831 obf: bootstrap._clb
            method_1810(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 831 obf: bootstrap._iew
            method_3625(): string;

            // 831 obf: bootstrap._iey
            method_3626(): string;

            // 831 obf: bootstrap._iez
            method_3627(): number;

            // 831 obf: bootstrap._ifa
            method_3628(): number;

            // 831 obf: bootstrap._ifc
            method_2363(): {
                method_1641(): number;
                method_2600(): number;
                method_3629(): string;
                getDisplayName(): string;
            }[];

            // 831 obf: bootstrap._ife
            method_2362(): number;

            // 831 obf: bootstrap._ifi
            method_2361(): boolean;

            // 831 obf: bootstrap._ifx
            method_3630(arg1: string): void;

            // 831 obf: bootstrap._ify
            method_3631(arg1: string): void;

            // 831 obf: bootstrap._iga
            method_3632(): void;
        }
    ): void;
} = {
    // 831 obf: bootstrap.bpy.d
    // 831 obf: bootstrap.bpy._bg
    method_21(
        arg0: {
            // 831 obf: bootstrap._clb
            method_1810(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 831 obf: bootstrap._iew
            method_3625(): string;

            // 831 obf: bootstrap._iey
            method_3626(): string;

            // 831 obf: bootstrap._iez
            method_3627(): number;

            // 831 obf: bootstrap._ifa
            method_3628(): number;

            // 831 obf: bootstrap._ifc
            method_2363(): {
                method_1641(): number;
                method_2600(): number;
                method_3629(): string;
                getDisplayName(): string;
            }[];

            // 831 obf: bootstrap._ife
            method_2362(): number;

            // 831 obf: bootstrap._ifi
            method_2361(): boolean;

            // 831 obf: bootstrap._ifx
            method_3630(arg1: string): void;

            // 831 obf: bootstrap._ify
            method_3631(arg1: string): void;

            // 831 obf: bootstrap._iga
            method_3632(): void;
        }
    ) {
        field_6440 = arg0;
        field_6441 = arg1;
    }
};

// 831 obf: bootstrap.re._slx._bcq
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6441.method_2361() ? field_6441.method_2362() : 0;
};

// 831 obf: bootstrap.re._slv._bcq
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_641[arg0.field_642++] = field_6441.method_2361() ? field_6441.method_3625() : '';
};

// 831 obf: bootstrap.re._sme._bcq
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6441.method_2361() ? field_6441.method_3628() : -1;
};

// 831 obf: bootstrap.re._smq._bcq
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_641[arg0.field_642++] = field_6441.method_2361() ? field_6441.method_3626() : '';
};

// 831 obf: bootstrap.re._smg._bcq
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6441.method_2361() ? field_6441.method_3627() : -1;
};

// 831 obf: bootstrap.re._slz._bcq
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362()) {
        arg0.field_641[arg0.field_642++] = field_6441.method_2363()[var1].getDisplayName();
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._snb._bcq
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362()) {
        arg0.field_641[arg0.field_642++] = field_6441.method_2363()[var1].getDisplayName();
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._smd._bcq
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362()) {
        arg0.field_639[arg0.field_640++] = field_6441.method_2363()[var1].method_2600();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._smb._bcq
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362()) {
        arg0.field_639[arg0.field_640++] = field_6441.method_2363()[var1].method_1641();
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._smr._bcq
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362()) {
        arg0.field_641[arg0.field_642++] = field_6441.method_2363()[var1].method_3629();
    } else {
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._smo._bcq
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6441.method_2361() && var1 >= 0 && var1 < field_6441.method_2362() && field_6441.method_2363()[var1].getDisplayName() === field_6440.method_1810().getDisplayName()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._rqm._bcq
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    field_6441.method_3630(var1);
};

// 831 obf: bootstrap.re._rqk._bcq
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    field_6441.method_3631(var1);
};

// 831 obf: bootstrap.re._rqo._bcq
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6441.method_3632();
};
