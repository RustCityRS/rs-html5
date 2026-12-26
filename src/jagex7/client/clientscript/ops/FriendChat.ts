import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bcy.a
let field_6458: {
    // 854 obf: bootstrap._ckq
    method_2311(): {
        getDisplayName(): string;
    };
};
// 854 obf: bootstrap.bcy.d
let field_6459: {
    // 854 obf: bootstrap._icr
    method_3575(): string;

    // 854 obf: bootstrap._ics
    method_3576(): string;

    // 854 obf: bootstrap._ict
    method_3577(): number;

    // 854 obf: bootstrap._icv
    method_3578(): number;

    // 854 obf: bootstrap._icx
    method_2786(): {
        method_1450(): number;
        method_2821(): number;
        method_3579(): string;
        getDisplayName(): string;
    }[];

    // 854 obf: bootstrap._icz
    method_2785(): number;

    // 854 obf: bootstrap._idc
    method_2784(): boolean;

    // 854 obf: bootstrap._idt
    method_3580(arg1: string): void;

    // 854 obf: bootstrap._idu
    method_3581(arg1: string): void;

    // 854 obf: bootstrap._idv
    method_3582(): void;
};

// 854 obf: bootstrap.bcy.b
// 854 obf: bootstrap.bcy
export const FriendChat: {
    method_1(
        arg0: {
            // 854 obf: bootstrap._ckq
            method_2311(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 854 obf: bootstrap._icr
            method_3575(): string;

            // 854 obf: bootstrap._ics
            method_3576(): string;

            // 854 obf: bootstrap._ict
            method_3577(): number;

            // 854 obf: bootstrap._icv
            method_3578(): number;

            // 854 obf: bootstrap._icx
            method_2786(): {
                method_1450(): number;
                method_2821(): number;
                method_3579(): string;
                getDisplayName(): string;
            }[];

            // 854 obf: bootstrap._icz
            method_2785(): number;

            // 854 obf: bootstrap._idc
            method_2784(): boolean;

            // 854 obf: bootstrap._idt
            method_3580(arg1: string): void;

            // 854 obf: bootstrap._idu
            method_3581(arg1: string): void;

            // 854 obf: bootstrap._idv
            method_3582(): void;
        }
    ): void;
} = {
    // 854 obf: bootstrap.bcy.c
    // 854 obf: bootstrap.bcy._bg
    method_1(
        arg0: {
            // 854 obf: bootstrap._ckq
            method_2311(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 854 obf: bootstrap._icr
            method_3575(): string;

            // 854 obf: bootstrap._ics
            method_3576(): string;

            // 854 obf: bootstrap._ict
            method_3577(): number;

            // 854 obf: bootstrap._icv
            method_3578(): number;

            // 854 obf: bootstrap._icx
            method_2786(): {
                method_1450(): number;
                method_2821(): number;
                method_3579(): string;
                getDisplayName(): string;
            }[];

            // 854 obf: bootstrap._icz
            method_2785(): number;

            // 854 obf: bootstrap._idc
            method_2784(): boolean;

            // 854 obf: bootstrap._idt
            method_3580(arg1: string): void;

            // 854 obf: bootstrap._idu
            method_3581(arg1: string): void;

            // 854 obf: bootstrap._idv
            method_3582(): void;
        }
    ) {
        field_6458 = arg0;
        field_6459 = arg1;
    }
};

// 854 obf: bootstrap.zv._snb._bcb
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6459.method_2784() ? field_6459.method_2785() : 0;
};

// 854 obf: bootstrap.zv._smz._bcb
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2645[arg0.field_2646++] = field_6459.method_2784() ? field_6459.method_3575() : '';
};

// 854 obf: bootstrap.zv._sni._bcb
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6459.method_2784() ? field_6459.method_3578() : -1;
};

// 854 obf: bootstrap.zv._snt._bcb
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2645[arg0.field_2646++] = field_6459.method_2784() ? field_6459.method_3576() : '';
};

// 854 obf: bootstrap.zv._snj._bcb
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6459.method_2784() ? field_6459.method_3577() : -1;
};

// 854 obf: bootstrap.zv._snd._bcb
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785()) {
        arg0.field_2645[arg0.field_2646++] = field_6459.method_2786()[var1].getDisplayName();
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._soc._bcb
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785()) {
        arg0.field_2645[arg0.field_2646++] = field_6459.method_2786()[var1].getDisplayName();
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._snh._bcb
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785()) {
        arg0.field_2643[arg0.field_2644++] = field_6459.method_2786()[var1].method_2821();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._snf._bcb
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785()) {
        arg0.field_2643[arg0.field_2644++] = field_6459.method_2786()[var1].method_1450();
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._snu._bcb
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785()) {
        arg0.field_2645[arg0.field_2646++] = field_6459.method_2786()[var1].method_3579();
    } else {
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._sns._bcb
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_6459.method_2784() && var1 >= 0 && var1 < field_6459.method_2785() && field_6459.method_2786()[var1].getDisplayName() === field_6458.method_2311().getDisplayName()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._rsd._bcb
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    field_6459.method_3580(var1);
};

// 854 obf: bootstrap.zv._rsb._bcb
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    field_6459.method_3581(var1);
};

// 854 obf: bootstrap.zv._rse._bcb
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_6459.method_3582();
};
