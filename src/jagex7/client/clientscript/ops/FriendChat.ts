import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.ns.a
let field_4141: {
    // 858 obf: bootstrap._cll
    getUserDetails(): {
        getDisplayName(): string;
    };
};
// 858 obf: bootstrap.ns.d
let field_4142: {
    // 858 obf: bootstrap._icr
    method_2016(): string;

    // 858 obf: bootstrap._ict
    method_2017(): string;

    // 858 obf: bootstrap._icu
    method_2018(): number;

    // 858 obf: bootstrap._icv
    method_2019(): number;

    // 858 obf: bootstrap._icw
    method_2020(): {
        method_2021(): string;
        getDisplayName(): string;
        getRank(): number;
        getWorld(): number;
    }[];

    // 858 obf: bootstrap._idb
    method_2022(): boolean;

    // 858 obf: bootstrap._icx
    getUserCount(): number;

    // 858 obf: bootstrap._idu
    joinFriendChat(arg1: string): void;

    // 858 obf: bootstrap._idv
    kickFriendChatUser(arg1: string): void;

    // 858 obf: bootstrap._idw
    leaveFriendChat(): void;
};

// 858 obf: bootstrap.ns.b
// 858 obf: bootstrap.ns
export const FriendChat: {
    method_7(
        arg0: {
            // 858 obf: bootstrap._cll
            getUserDetails(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 858 obf: bootstrap._icr
            method_2016(): string;

            // 858 obf: bootstrap._ict
            method_2017(): string;

            // 858 obf: bootstrap._icu
            method_2018(): number;

            // 858 obf: bootstrap._icv
            method_2019(): number;

            // 858 obf: bootstrap._icw
            method_2020(): {
                method_2021(): string;
                getDisplayName(): string;
                getRank(): number;
                getWorld(): number;
            }[];

            // 858 obf: bootstrap._idb
            method_2022(): boolean;

            // 858 obf: bootstrap._icx
            getUserCount(): number;

            // 858 obf: bootstrap._idu
            joinFriendChat(arg1: string): void;

            // 858 obf: bootstrap._idv
            kickFriendChatUser(arg1: string): void;

            // 858 obf: bootstrap._idw
            leaveFriendChat(): void;
        }
    ): void;
} = {
    // 858 obf: bootstrap.ns.c
    // 858 obf: bootstrap.ns._bf
    method_7(
        arg0: {
            // 858 obf: bootstrap._cll
            getUserDetails(): {
                getDisplayName(): string;
            };
        },
        arg1: {
            // 858 obf: bootstrap._icr
            method_2016(): string;

            // 858 obf: bootstrap._ict
            method_2017(): string;

            // 858 obf: bootstrap._icu
            method_2018(): number;

            // 858 obf: bootstrap._icv
            method_2019(): number;

            // 858 obf: bootstrap._icw
            method_2020(): {
                method_2021(): string;
                getDisplayName(): string;
                getRank(): number;
                getWorld(): number;
            }[];

            // 858 obf: bootstrap._idb
            method_2022(): boolean;

            // 858 obf: bootstrap._icx
            getUserCount(): number;

            // 858 obf: bootstrap._idu
            joinFriendChat(arg1: string): void;

            // 858 obf: bootstrap._idv
            kickFriendChatUser(arg1: string): void;

            // 858 obf: bootstrap._idw
            leaveFriendChat(): void;
        }
    ) {
        field_4141 = arg0;
        field_4142 = arg1;
    }
};

// 858 obf: bootstrap.bli._slq._bcc
ClientScriptOpCode._clan_getchatcount.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4142.method_2022() ? field_4142.getUserCount() : 0;
};

// 858 obf: bootstrap.bli._slo._bcc
ClientScriptOpCode._clan_getchatdisplayname.execute = (arg0: ClientScriptState<string>): void => {
    arg0.objectStack[arg0.objectStackPointer++] = field_4142.method_2022() ? field_4142.method_2016() : '';
};

// 858 obf: bootstrap.bli._slx._bcc
ClientScriptOpCode._clan_getchatminkick.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4142.method_2022() ? field_4142.method_2019() : -1;
};

// 858 obf: bootstrap.bli._smj._bcc
ClientScriptOpCode._clan_getchatownername.execute = (arg0: ClientScriptState<string>): void => {
    arg0.objectStack[arg0.objectStackPointer++] = field_4142.method_2022() ? field_4142.method_2017() : '';
};

// 858 obf: bootstrap.bli._slz._bcc
ClientScriptOpCode._clan_getchatrank.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4142.method_2022() ? field_4142.method_2018() : -1;
};

// 858 obf: bootstrap.bli._slr._bcc
ClientScriptOpCode._clan_getchatusername.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount()) {
        arg0.objectStack[arg0.objectStackPointer++] = field_4142.method_2020()[var1].getDisplayName();
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._smt._bcc
ClientScriptOpCode._clan_getchatusername_unfiltered.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount()) {
        arg0.objectStack[arg0.objectStackPointer++] = field_4142.method_2020()[var1].getDisplayName();
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._slv._bcc
ClientScriptOpCode._clan_getchatuserrank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount()) {
        arg0.intStack[arg0.intStackPointer++] = field_4142.method_2020()[var1].getRank();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._slt._bcc
ClientScriptOpCode._clan_getchatuserworld.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount()) {
        arg0.intStack[arg0.intStackPointer++] = field_4142.method_2020()[var1].getWorld();
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._smk._bcc
ClientScriptOpCode._clan_getchatuserworldname.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount()) {
        arg0.objectStack[arg0.objectStackPointer++] = field_4142.method_2020()[var1].method_2021();
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._smh._bcc
ClientScriptOpCode._clan_isself.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4142.method_2022() && var1 >= 0 && var1 < field_4142.getUserCount() && field_4142.method_2020()[var1].getDisplayName() === field_4141.getUserDetails().getDisplayName()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._rqf._bcc
ClientScriptOpCode._clan_joinchat.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    field_4142.joinFriendChat(var1);
};

// 858 obf: bootstrap.bli._rqe._bcc
ClientScriptOpCode._clan_kickuser.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    field_4142.kickFriendChatUser(var1);
};

// 858 obf: bootstrap.bli._rqh._bcc
ClientScriptOpCode._clan_leavechat.execute = (arg0: ClientScriptState): void => {
    field_4142.leaveFriendChat();
};
