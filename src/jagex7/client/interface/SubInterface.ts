// 858 obf: bootstrap.blk
export interface SubInterface {
    // 858 obf: bootstrap.blk._fce
    method_699(): boolean;

    // 858 obf: bootstrap.blk._kxc
    method_2191(value: boolean): void;

    // 858 obf: bootstrap.blk._hja
    getInterfaceID(): number;

    // 858 obf: bootstrap.blk._hjg
    getCombinedID(): number;

    // 858 obf: bootstrap.blk._kxd
    method_2192(value: number): void;

    // 858 obf: bootstrap.blk._kxf
    method_2193(): number;

    // 858 obf: bootstrap.blk._kxg
    method_2194(): boolean;

    // 858 obf: bootstrap.blk._oh
    method_2195(): void;
}

// 858 obf: bootstrap.blk
export const SubInterface = (arg0: {
    // 858 obf: bootstrap._hgf
    field_1528: number;
    // 858 obf: bootstrap._ieg
    layer$1: number;
    // 858 obf: bootstrap._ieh
    kind: number;
    // 858 obf: bootstrap._iej
    field_1894: boolean;
}): SubInterface => {
    let var1 = false;

    const fields = {} as {
        // 858 obf: bootstrap._hgf
        field_1528: number;
        // 858 obf: bootstrap._ieg
        layer$1: number;
        // 858 obf: bootstrap._ieh
        kind: number;
        // 858 obf: bootstrap._iej
        field_1894: boolean;
    };

    const var2: SubInterface = {
        // 858 obf: bootstrap.blk._fce
        method_699() {
            return var1;
        },

        // 858 obf: bootstrap.blk._kxc
        method_2191(arg0: boolean) {
            var1 = arg0;
        },

        // 858 obf: bootstrap.blk._hja
        getInterfaceID() {
            return fields.field_1528;
        },

        // 858 obf: bootstrap.blk._hjg
        getCombinedID() {
            return fields.layer$1;
        },

        // 858 obf: bootstrap.blk._kxd
        method_2192(arg0: number) {
            fields.layer$1 = arg0;
        },

        // 858 obf: bootstrap.blk._kxf
        method_2193() {
            return fields.kind;
        },

        // 858 obf: bootstrap.blk._kxg
        method_2194() {
            return fields.field_1894;
        },

        // 858 obf: bootstrap.blk._oh
        method_2195() {}
    };
    if (arg0.field_1528 !== undefined && arg0.layer$1 !== undefined && arg0.kind !== undefined && arg0.field_1894 != undefined) {
        fields.field_1528 = arg0.field_1528;
        fields.layer$1 = arg0.layer$1;
        fields.kind = arg0.kind;
        fields.field_1894 = arg0.field_1894;
    } else {
        throw new Error('1280 ');
    }
    return var2;
};
