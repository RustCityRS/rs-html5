// 854 obf: bootstrap.yb
export interface class_120 {
    // 854 obf: bootstrap.yb._ho
    method_798: () => number;

    // 854 obf: bootstrap.yb._vw
    method_796: () => unknown;

    // 854 obf: bootstrap.yb._vy
    method_797: () => unknown;

    // 854 obf: bootstrap.yb._bcw
    serialize: () => { myID: number; field_819: unknown; field_822: unknown };
}

// 854 obf: bootstrap.yb.a
// 854 obf: bootstrap.yb
export const class_120 = (
    arg0:
        | {
              // 854 obf: bootstrap._hh
              myID: number;

              // 854 obf: bootstrap._vl
              field_819: unknown;

              // 854 obf: bootstrap._vm
              field_822: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_819?: never;
              field_822?: never;

              // 854 obf: bootstrap._jyf
              serializedModel: { myID: number; field_819: unknown; field_822: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_819 !== undefined && arg0.field_822 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_819;
        var3 = arg0.field_822;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_819;
        var3 = arg0.serializedModel.field_822;
    } else {
        throw new Error('1800 ');
    }

    const var4: class_120 = {
        // 854 obf: bootstrap.yb._ho
        method_798(): number {
            return var1;
        },

        // 854 obf: bootstrap.yb._vw
        method_796() {
            return var2;
        },

        // 854 obf: bootstrap.yb._vy
        method_797() {
            return var3;
        },

        // 854 obf: bootstrap.yb._bcw
        serialize() {
            return {
                myID: var1,
                field_819: var2,
                field_822: var3
            };
        }
    };
    return var4;
};
