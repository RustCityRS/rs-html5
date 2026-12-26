// 858 obf: bootstrap.qb
export interface ChatLine {
    // 858 obf: bootstrap.qb._bfv
    getID(): number;

    // 858 obf: bootstrap.qb._ctf
    method_31(): number;

    // 858 obf: bootstrap.qb._cth
    method_32(): number;

    // 858 obf: bootstrap.qb._xu
    method_33(): number;

    // 858 obf: bootstrap.qb._baj
    getFlags(): number;

    // 858 obf: bootstrap.qb._ctj
    method_34(): string | undefined;

    // 858 obf: bootstrap.qb._ctl
    method_35(): string | undefined;

    // 858 obf: bootstrap.qb._ctn
    method_36(): string | undefined;

    // 858 obf: bootstrap.qb._ctp
    getClanName(): string | undefined;

    // 858 obf: bootstrap.qb._ctq
    method_37(): number | undefined;

    // 858 obf: bootstrap.qb._ctr
    method_38(): string | undefined;

    // 858 obf: bootstrap.qb._cts
    method_39(): { serialID: number } | undefined;

    // 858 obf: bootstrap.qb._ctu
    method_40(options: {
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap._ctw
        field_34: number;
        // 858 obf: bootstrap._cty
        field_35: number;
        // 858 obf: bootstrap.type
        type: number;
        // 858 obf: bootstrap.flags
        flags: number;
        // 858 obf: bootstrap._ctz
        field_36: string | undefined;
        // 858 obf: bootstrap._cub
        field_37: string | undefined;
        // 858 obf: bootstrap._cud
        field_38: string | undefined;
        // 858 obf: bootstrap._cue
        field_39: string | undefined;
        // 858 obf: bootstrap._cuf
        field_40: number | undefined;
        // 858 obf: bootstrap._cug
        field_41: string | undefined;
        // 858 obf: bootstrap._cui
        field_42: { serialID: number } | undefined;
    }): void;
}

// 858 obf: bootstrap.qb.a
// 858 obf: bootstrap.qb
export const ChatLine = (arg0?: {
    // 858 obf: bootstrap.id
    id: number;
    // 858 obf: bootstrap._ctw
    field_34: number;
    // 858 obf: bootstrap._cty
    field_35: number;
    // 858 obf: bootstrap.type
    type: number;
    // 858 obf: bootstrap.flags
    flags: number;
    // 858 obf: bootstrap._ctz
    field_36: string | undefined;
    // 858 obf: bootstrap._cub
    field_37: string | undefined;
    // 858 obf: bootstrap._cud
    field_38: string | undefined;
    // 858 obf: bootstrap._cue
    field_39: string | undefined;
    // 858 obf: bootstrap._cuf
    field_40: number | undefined;
    // 858 obf: bootstrap._cug
    field_41: string | undefined;
    // 858 obf: bootstrap._cui
    field_42: { serialID: number } | undefined;
}): ChatLine => {
    if (arg0 === undefined) {
        throw new Error('913 ');
    }

    const fields = {} as {
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap._ctw
        field_34: number;
        // 858 obf: bootstrap._cty
        field_35: number;
        // 858 obf: bootstrap.type
        type: number;
        // 858 obf: bootstrap.flags
        flags: number;
        // 858 obf: bootstrap._ctz
        field_36: string | undefined;
        // 858 obf: bootstrap._cub
        field_37: string | undefined;
        // 858 obf: bootstrap._cud
        field_38: string | undefined;
        // 858 obf: bootstrap._cue
        field_39: string | undefined;
        // 858 obf: bootstrap._cuf
        field_40: number | undefined;
        // 858 obf: bootstrap._cug
        field_41: string | undefined;
        // 858 obf: bootstrap._cui
        field_42: { serialID: number } | undefined;
    };

    const var1: ChatLine = {
        // 858 obf: bootstrap.qb._bfv
        getID() {
            return fields.id;
        },

        // 858 obf: bootstrap.qb._ctf
        method_31() {
            return fields.field_34;
        },

        // 858 obf: bootstrap.qb._cth
        method_32() {
            return fields.field_35;
        },

        // 858 obf: bootstrap.qb._xu
        method_33() {
            return fields.type;
        },

        // 858 obf: bootstrap.qb._baj
        getFlags() {
            return fields.flags;
        },

        // 858 obf: bootstrap.qb._ctj
        method_34() {
            return fields.field_36;
        },

        // 858 obf: bootstrap.qb._ctl
        method_35() {
            return fields.field_37;
        },

        // 858 obf: bootstrap.qb._ctn
        method_36() {
            return fields.field_38;
        },

        // 858 obf: bootstrap.qb._ctp
        getClanName() {
            return fields.field_39;
        },

        // 858 obf: bootstrap.qb._ctq
        method_37() {
            return fields.field_40;
        },

        // 858 obf: bootstrap.qb._ctr
        method_38() {
            return fields.field_41;
        },

        // 858 obf: bootstrap.qb._cts
        method_39() {
            return fields.field_42;
        },

        // 858 obf: bootstrap.qb._ctu
        method_40(arg0) {
            fields.id = arg0.id;
            fields.field_34 = arg0.field_34;
            fields.field_35 = arg0.field_35;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_36 = arg0.field_36;
            fields.field_37 = arg0.field_37;
            fields.field_38 = arg0.field_38;
            fields.field_39 = arg0.field_39;
            fields.field_40 = arg0.field_40;
            fields.field_41 = arg0.field_41;
            fields.field_42 = arg0.field_42;
        }
    };
    const var2 = var1.method_40;
    var2(arg0);
    return var1;
};
