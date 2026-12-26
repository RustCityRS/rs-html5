// 855 obf: bootstrap.blv
export interface class_28 {
    // 855 obf: bootstrap.blv._hm
    method_358: () => number;

    // 855 obf: bootstrap.blv._vs
    method_844: () => unknown;

    // 855 obf: bootstrap.blv._vt
    method_845: () => unknown;

    // 855 obf: bootstrap.blv._bcq
    serialize: () => { myID: number; field_942: unknown; field_945: unknown };
}

// 855 obf: bootstrap.blv.a
// 855 obf: bootstrap.blv
export const class_28 = (
    arg0:
        | {
              // 855 obf: bootstrap._he
              myID: number;

              // 855 obf: bootstrap._vh
              field_942: unknown;

              // 855 obf: bootstrap._vi
              field_945: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_942?: never;
              field_945?: never;

              // 855 obf: bootstrap._jys
              serializedModel: { myID: number; field_942: unknown; field_945: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_942 !== undefined && arg0.field_945 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_942;
        var3 = arg0.field_945;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_942;
        var3 = arg0.serializedModel.field_945;
    } else {
        throw new Error('1591 ');
    }

    const var4: class_28 = {
        // 855 obf: bootstrap.blv._hm
        method_358(): number {
            return var1;
        },

        // 855 obf: bootstrap.blv._vs
        method_844() {
            return var2;
        },

        // 855 obf: bootstrap.blv._vt
        method_845() {
            return var3;
        },

        // 855 obf: bootstrap.blv._bcq
        serialize() {
            return {
                myID: var1,
                field_942: var2,
                field_945: var3
            };
        }
    };
    return var4;
};
