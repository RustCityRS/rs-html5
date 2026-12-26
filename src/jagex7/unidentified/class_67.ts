// 831 obf: bootstrap.bxm
export interface class_67 {
    // 831 obf: bootstrap.bxm._hl
    method_658: () => number;

    // 831 obf: bootstrap.bxm._wg
    method_676: () => unknown;

    // 831 obf: bootstrap.bxm._wj
    method_677: () => unknown;

    // 831 obf: bootstrap.bxm._bdo
    serialize: () => { myID: number; field_1169: unknown; field_1170: unknown };
}

// 831 obf: bootstrap.bxm.a
// 831 obf: bootstrap.bxm
export const class_67 = (
    arg0:
        | {
              // 831 obf: bootstrap._he
              myID: number;

              // 831 obf: bootstrap._vs
              field_1169: unknown;

              // 831 obf: bootstrap._vt
              field_1170: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_1169?: never;
              field_1170?: never;

              // 831 obf: bootstrap._kat
              serializedModel: { myID: number; field_1169: unknown; field_1170: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_1169 !== undefined && arg0.field_1170 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_1169;
        var3 = arg0.field_1170;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_1169;
        var3 = arg0.serializedModel.field_1170;
    } else {
        throw new Error('783 ');
    }

    const var4: class_67 = {
        // 831 obf: bootstrap.bxm._hl
        method_658(): number {
            return var1;
        },

        // 831 obf: bootstrap.bxm._wg
        method_676() {
            return var2;
        },

        // 831 obf: bootstrap.bxm._wj
        method_677() {
            return var3;
        },

        // 831 obf: bootstrap.bxm._bdo
        serialize() {
            return {
                myID: var1,
                field_1169: var2,
                field_1170: var3
            };
        }
    };
    return var4;
};
