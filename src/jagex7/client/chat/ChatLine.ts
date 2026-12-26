// 855 obf: bootstrap.mg
export interface ChatLine {
    // 855 obf: bootstrap.mg._bfd
    getID(): number;

    // 855 obf: bootstrap.mg._csn
    method_2419(): number;

    // 855 obf: bootstrap.mg._cso
    method_2420(): number;

    // 855 obf: bootstrap.mg._xs
    method_1145(): number;

    // 855 obf: bootstrap.mg._bag
    getFlags(): number;

    // 855 obf: bootstrap.mg._csp
    method_2421(): string | undefined;

    // 855 obf: bootstrap.mg._csq
    method_2422(): string | undefined;

    // 855 obf: bootstrap.mg._cst
    method_2423(): string | undefined;

    // 855 obf: bootstrap.mg._csu
    method_2424(): string | undefined;

    // 855 obf: bootstrap.mg._csv
    method_2425(): number | undefined;

    // 855 obf: bootstrap.mg._csw
    method_2426(): string | undefined;

    // 855 obf: bootstrap.mg._csx
    method_2427(): { serialID: number } | undefined;

    // 855 obf: bootstrap.mg._csz
    method_2428(options: {
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap._cta
        field_2690: number;
        // 855 obf: bootstrap._ctc
        field_2691: number;
        // 855 obf: bootstrap.type
        type: number;
        // 855 obf: bootstrap.flags
        flags: number;
        // 855 obf: bootstrap._cte
        field_2692: string | undefined;
        // 855 obf: bootstrap._ctg
        field_2693: string | undefined;
        // 855 obf: bootstrap._cth
        field_2694: string | undefined;
        // 855 obf: bootstrap._ctj
        field_2695: string | undefined;
        // 855 obf: bootstrap._ctl
        field_2696: number | undefined;
        // 855 obf: bootstrap._ctn
        field_2697: string | undefined;
        // 855 obf: bootstrap._cto
        field_2698: { serialID: number } | undefined;
    }): void;
}

// 855 obf: bootstrap.mg.a
// 855 obf: bootstrap.mg
export const ChatLine = (arg0?: {
    // 855 obf: bootstrap.id
    id: number;
    // 855 obf: bootstrap._cta
    field_2690: number;
    // 855 obf: bootstrap._ctc
    field_2691: number;
    // 855 obf: bootstrap.type
    type: number;
    // 855 obf: bootstrap.flags
    flags: number;
    // 855 obf: bootstrap._cte
    field_2692: string | undefined;
    // 855 obf: bootstrap._ctg
    field_2693: string | undefined;
    // 855 obf: bootstrap._cth
    field_2694: string | undefined;
    // 855 obf: bootstrap._ctj
    field_2695: string | undefined;
    // 855 obf: bootstrap._ctl
    field_2696: number | undefined;
    // 855 obf: bootstrap._ctn
    field_2697: string | undefined;
    // 855 obf: bootstrap._cto
    field_2698: { serialID: number } | undefined;
}): ChatLine => {
    if (arg0 === undefined) {
        throw new Error('840 ');
    }

    const fields = {} as {
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap._cta
        field_2690: number;
        // 855 obf: bootstrap._ctc
        field_2691: number;
        // 855 obf: bootstrap.type
        type: number;
        // 855 obf: bootstrap.flags
        flags: number;
        // 855 obf: bootstrap._cte
        field_2692: string | undefined;
        // 855 obf: bootstrap._ctg
        field_2693: string | undefined;
        // 855 obf: bootstrap._cth
        field_2694: string | undefined;
        // 855 obf: bootstrap._ctj
        field_2695: string | undefined;
        // 855 obf: bootstrap._ctl
        field_2696: number | undefined;
        // 855 obf: bootstrap._ctn
        field_2697: string | undefined;
        // 855 obf: bootstrap._cto
        field_2698: { serialID: number } | undefined;
    };

    const var1: ChatLine = {
        // 855 obf: bootstrap.mg._bfd
        getID() {
            return fields.id;
        },

        // 855 obf: bootstrap.mg._csn
        method_2419() {
            return fields.field_2690;
        },

        // 855 obf: bootstrap.mg._cso
        method_2420() {
            return fields.field_2691;
        },

        // 855 obf: bootstrap.mg._xs
        method_1145() {
            return fields.type;
        },

        // 855 obf: bootstrap.mg._bag
        getFlags() {
            return fields.flags;
        },

        // 855 obf: bootstrap.mg._csp
        method_2421() {
            return fields.field_2692;
        },

        // 855 obf: bootstrap.mg._csq
        method_2422() {
            return fields.field_2693;
        },

        // 855 obf: bootstrap.mg._cst
        method_2423() {
            return fields.field_2694;
        },

        // 855 obf: bootstrap.mg._csu
        method_2424() {
            return fields.field_2695;
        },

        // 855 obf: bootstrap.mg._csv
        method_2425() {
            return fields.field_2696;
        },

        // 855 obf: bootstrap.mg._csw
        method_2426() {
            return fields.field_2697;
        },

        // 855 obf: bootstrap.mg._csx
        method_2427() {
            return fields.field_2698;
        },

        // 855 obf: bootstrap.mg._csz
        method_2428(arg0) {
            fields.id = arg0.id;
            fields.field_2690 = arg0.field_2690;
            fields.field_2691 = arg0.field_2691;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_2692 = arg0.field_2692;
            fields.field_2693 = arg0.field_2693;
            fields.field_2694 = arg0.field_2694;
            fields.field_2695 = arg0.field_2695;
            fields.field_2696 = arg0.field_2696;
            fields.field_2697 = arg0.field_2697;
            fields.field_2698 = arg0.field_2698;
        }
    };
    const var2 = var1.method_2428;
    var2(arg0);
    return var1;
};
