// 831 obf: bootstrap.mc
export interface class_99 {
    // 831 obf: bootstrap.mc._bgb
    getID(): number;

    // 831 obf: bootstrap.mc._cto
    method_2055(): number;

    // 831 obf: bootstrap.mc._yn
    method_1163(): number;

    // 831 obf: bootstrap.mc._bax
    getFlags(): number;

    // 831 obf: bootstrap.mc._ctp
    method_2056(): string | undefined;

    // 831 obf: bootstrap.mc._ctr
    method_2057(): string | undefined;

    // 831 obf: bootstrap.mc._ctt
    method_2058(): string | undefined;

    // 831 obf: bootstrap.mc._ctu
    method_2059(): string | undefined;

    // 831 obf: bootstrap.mc._ctv
    method_2060(): number | undefined;

    // 831 obf: bootstrap.mc._ctx
    method_2061(): string | undefined;

    // 831 obf: bootstrap.mc._ctz
    method_2062(options: {
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap._cua
        field_2686: number;
        // 831 obf: bootstrap.type
        type: number;
        // 831 obf: bootstrap.flags
        flags: number;
        // 831 obf: bootstrap._cub
        field_2687: string | undefined;
        // 831 obf: bootstrap._cuc
        field_2688: string | undefined;
        // 831 obf: bootstrap._cud
        field_2689: string | undefined;
        // 831 obf: bootstrap._cue
        field_2690: string | undefined;
        // 831 obf: bootstrap._cuf
        field_2691: number | undefined;
        // 831 obf: bootstrap._cug
        field_2692: string | undefined;
    }): void;
}

// 831 obf: bootstrap.mc.a
// 831 obf: bootstrap.mc
export const class_99 = (arg0?: {
    // 831 obf: bootstrap.id
    id: number;
    // 831 obf: bootstrap._cua
    field_2686: number;
    // 831 obf: bootstrap.type
    type: number;
    // 831 obf: bootstrap.flags
    flags: number;
    // 831 obf: bootstrap._cub
    field_2687: string | undefined;
    // 831 obf: bootstrap._cuc
    field_2688: string | undefined;
    // 831 obf: bootstrap._cud
    field_2689: string | undefined;
    // 831 obf: bootstrap._cue
    field_2690: string | undefined;
    // 831 obf: bootstrap._cuf
    field_2691: number | undefined;
    // 831 obf: bootstrap._cug
    field_2692: string | undefined;
}): class_99 => {
    if (arg0 === undefined) {
        throw new Error('54 ');
    }

    const fields = {} as {
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap._cua
        field_2686: number;
        // 831 obf: bootstrap.type
        type: number;
        // 831 obf: bootstrap.flags
        flags: number;
        // 831 obf: bootstrap._cub
        field_2687: string | undefined;
        // 831 obf: bootstrap._cuc
        field_2688: string | undefined;
        // 831 obf: bootstrap._cud
        field_2689: string | undefined;
        // 831 obf: bootstrap._cue
        field_2690: string | undefined;
        // 831 obf: bootstrap._cuf
        field_2691: number | undefined;
        // 831 obf: bootstrap._cug
        field_2692: string | undefined;
    };

    const var1: class_99 = {
        // 831 obf: bootstrap.mc._bgb
        getID() {
            return fields.id;
        },

        // 831 obf: bootstrap.mc._cto
        method_2055() {
            return fields.field_2686;
        },

        // 831 obf: bootstrap.mc._yn
        method_1163() {
            return fields.type;
        },

        // 831 obf: bootstrap.mc._bax
        getFlags() {
            return fields.flags;
        },

        // 831 obf: bootstrap.mc._ctp
        method_2056() {
            return fields.field_2687;
        },

        // 831 obf: bootstrap.mc._ctr
        method_2057() {
            return fields.field_2688;
        },

        // 831 obf: bootstrap.mc._ctt
        method_2058() {
            return fields.field_2689;
        },

        // 831 obf: bootstrap.mc._ctu
        method_2059() {
            return fields.field_2690;
        },

        // 831 obf: bootstrap.mc._ctv
        method_2060() {
            return fields.field_2691;
        },

        // 831 obf: bootstrap.mc._ctx
        method_2061() {
            return fields.field_2692;
        },

        // 831 obf: bootstrap.mc._ctz
        method_2062(arg0) {
            fields.id = arg0.id;
            fields.field_2686 = arg0.field_2686;
            fields.type = arg0.type;
            fields.flags = arg0.flags;
            fields.field_2687 = arg0.field_2687;
            fields.field_2688 = arg0.field_2688;
            fields.field_2689 = arg0.field_2689;
            fields.field_2690 = arg0.field_2690;
            fields.field_2691 = arg0.field_2691;
            fields.field_2692 = arg0.field_2692;
        }
    };
    const var2 = var1.method_2062;
    var2(arg0);
    return var1;
};
