// 783 obf: bootstrap.zx
export interface class_173 {
    // 783 obf: bootstrap.zx._hg
    method_1154: () => number;

    // 783 obf: bootstrap.zx._vp
    method_794: () => unknown;

    // 783 obf: bootstrap.zx._vr
    method_795: () => unknown;

    // 783 obf: bootstrap.zx._bcp
    serialize: () => { myID: number; field_979: unknown; field_982: unknown };
}

// 783 obf: bootstrap.zx.a
// 783 obf: bootstrap.zx
export const class_173 = (
    arg0:
        | {
              // 783 obf: bootstrap._ha
              myID: number;

              // 783 obf: bootstrap._vb
              field_979: unknown;

              // 783 obf: bootstrap._vc
              field_982: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_979?: never;
              field_982?: never;

              // 783 obf: bootstrap._jnw
              serializedModel: { myID: number; field_979: unknown; field_982: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_979 !== undefined && arg0.field_982 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_979;
        var3 = arg0.field_982;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_979;
        var3 = arg0.serializedModel.field_982;
    } else {
        throw new Error('1663 ');
    }

    const var4: class_173 = {
        // 783 obf: bootstrap.zx._hg
        method_1154(): number {
            return var1;
        },

        // 783 obf: bootstrap.zx._vp
        method_794() {
            return var2;
        },

        // 783 obf: bootstrap.zx._vr
        method_795() {
            return var3;
        },

        // 783 obf: bootstrap.zx._bcp
        serialize() {
            return {
                myID: var1,
                field_979: var2,
                field_982: var3
            };
        }
    };
    return var4;
};
