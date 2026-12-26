// 780 obf: bootstrap.bvg
export interface class_92 {
    // 780 obf: bootstrap.bvg._hc
    method_181: () => number;

    // 780 obf: bootstrap.bvg._vq
    method_786: () => unknown;

    // 780 obf: bootstrap.bvg._vs
    method_787: () => unknown;

    // 780 obf: bootstrap.bvg._bcy
    serialize: () => { myID: number; field_966: unknown; field_969: unknown };
}

// 780 obf: bootstrap.bvg.a
// 780 obf: bootstrap.bvg
export const class_92 = (
    arg0:
        | {
              // 780 obf: bootstrap._gv
              myID: number;

              // 780 obf: bootstrap._ve
              field_966: unknown;

              // 780 obf: bootstrap._vf
              field_969: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_966?: never;
              field_969?: never;

              // 780 obf: bootstrap._jnt
              serializedModel: { myID: number; field_966: unknown; field_969: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_966 !== undefined && arg0.field_969 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_966;
        var3 = arg0.field_969;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_966;
        var3 = arg0.serializedModel.field_969;
    } else {
        throw new Error('1378 ');
    }

    const var4: class_92 = {
        // 780 obf: bootstrap.bvg._hc
        method_181(): number {
            return var1;
        },

        // 780 obf: bootstrap.bvg._vq
        method_786() {
            return var2;
        },

        // 780 obf: bootstrap.bvg._vs
        method_787() {
            return var3;
        },

        // 780 obf: bootstrap.bvg._bcy
        serialize() {
            return {
                myID: var1,
                field_966: var2,
                field_969: var3
            };
        }
    };
    return var4;
};
