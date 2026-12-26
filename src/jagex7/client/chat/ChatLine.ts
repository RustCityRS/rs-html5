// 854 obf: bootstrap.bzo
export interface ChatLine {
    // 854 obf: bootstrap.bzo._bfe
    getID(): number;

    // 854 obf: bootstrap.bzo._cta
    method_3941(): number;

    // 854 obf: bootstrap.bzo._ctb
    method_3675(): number;

    // 854 obf: bootstrap.bzo._ye
    method_353(): number;

    // 854 obf: bootstrap.bzo._bam
    getFlags(): number;

    // 854 obf: bootstrap.bzo._ctd
    method_3676(): string | undefined;

    // 854 obf: bootstrap.bzo._cte
    method_3677(): string | undefined;

    // 854 obf: bootstrap.bzo._ctf
    method_3678(): string | undefined;

    // 854 obf: bootstrap.bzo._cth
    method_2344(): string | undefined;

    // 854 obf: bootstrap.bzo._cti
    method_3679(): number | undefined;

    // 854 obf: bootstrap.bzo._ctj
    method_3680(): string | undefined;

    // 854 obf: bootstrap.bzo._ctk
    method_3681(): { serialID: number } | undefined;

    // 854 obf: bootstrap.bzo._ctl
    method_3942(options: {
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap._ctm
        field_4105: number;
        // 854 obf: bootstrap._ctn
        field_4106: number;
        // 854 obf: bootstrap.type
        type: number;
        // 854 obf: bootstrap.flags
        flags: number;
        // 854 obf: bootstrap._ctp
        field_4107: string | undefined;
        // 854 obf: bootstrap._ctr
        field_4108: string | undefined;
        // 854 obf: bootstrap._cts
        field_4109: string | undefined;
        // 854 obf: bootstrap._ctu
        field_64: string | undefined;
        // 854 obf: bootstrap._ctw
        field_4110: number | undefined;
        // 854 obf: bootstrap._cty
        field_3841: string | undefined;
        // 854 obf: bootstrap._cua
        field_4111: { serialID: number } | undefined;
    }): void;
}

// 854 obf: bootstrap.bzo.a
// 854 obf: bootstrap.bzo
export const ChatLine = (arg0?: {
    // 854 obf: bootstrap.id
    id: number;
    // 854 obf: bootstrap._ctm
    field_4105: number;
    // 854 obf: bootstrap._ctn
    field_4106: number;
    // 854 obf: bootstrap.type
    type: number;
    // 854 obf: bootstrap.flags
    flags: number;
    // 854 obf: bootstrap._ctp
    field_4107: string | undefined;
    // 854 obf: bootstrap._ctr
    field_4108: string | undefined;
    // 854 obf: bootstrap._cts
    field_4109: string | undefined;
    // 854 obf: bootstrap._ctu
    field_64: string | undefined;
    // 854 obf: bootstrap._ctw
    field_4110: number | undefined;
    // 854 obf: bootstrap._cty
    field_3841: string | undefined;
    // 854 obf: bootstrap._cua
    field_4111: { serialID: number } | undefined;
}): ChatLine => {
    if (arg0 === undefined) {
        throw new Error('1049 ');
    }

    const fields = {} as {
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap._ctm
        field_4105: number;
        // 854 obf: bootstrap._ctn
        field_4106: number;
        // 854 obf: bootstrap.type
        type: number;
        // 854 obf: bootstrap.flags
        flags: number;
        // 854 obf: bootstrap._ctp
        field_4107: string | undefined;
        // 854 obf: bootstrap._ctr
        field_4108: string | undefined;
        // 854 obf: bootstrap._cts
        field_4109: string | undefined;
        // 854 obf: bootstrap._ctu
        field_64: string | undefined;
        // 854 obf: bootstrap._ctw
        field_4110: number | undefined;
        // 854 obf: bootstrap._cty
        field_3841: string | undefined;
        // 854 obf: bootstrap._cua
        field_4111: { serialID: number } | undefined;
    };

    const var1: ChatLine = {
        // 854 obf: bootstrap.bzo._bfe
        getID() {
            return fields.id;
        },

        // 854 obf: bootstrap.bzo._cta
        method_3941() {
            return fields.field_4105;
        },

        // 854 obf: bootstrap.bzo._ctb
        method_3675() {
            return fields.field_4106;
        },

        // 854 obf: bootstrap.bzo._ye
        method_353() {
            return fields.type;
        },

        // 854 obf: bootstrap.bzo._bam
        getFlags() {
            return fields.flags;
        },

        // 854 obf: bootstrap.bzo._ctd
        method_3676() {
            return fields.field_4107;
        },

        // 854 obf: bootstrap.bzo._cte
        method_3677() {
            return fields.field_4108;
        },

        // 854 obf: bootstrap.bzo._ctf
        method_3678() {
            return fields.field_4109;
        },

        // 854 obf: bootstrap.bzo._cth
        method_2344() {
            return fields.field_64;
        },

        // 854 obf: bootstrap.bzo._cti
        method_3679() {
            return fields.field_4110;
        },

        // 854 obf: bootstrap.bzo._ctj
        method_3680() {
            return fields.field_3841;
        },

        // 854 obf: bootstrap.bzo._ctk
        method_3681() {
            return fields.field_4111;
        },

        // 854 obf: bootstrap.bzo._ctl
        method_3942(arg0) {
            fields.id = arg0.id;
            fields.field_4105 = arg0.field_4105;
            fields.field_4106 = arg0.field_4106;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_4107 = arg0.field_4107;
            fields.field_4108 = arg0.field_4108;
            fields.field_4109 = arg0.field_4109;
            fields.field_64 = arg0.field_64;
            fields.field_4110 = arg0.field_4110;
            fields.field_3841 = arg0.field_3841;
            fields.field_4111 = arg0.field_4111;
        }
    };
    const var2 = var1.method_3942;
    var2(arg0);
    return var1;
};
