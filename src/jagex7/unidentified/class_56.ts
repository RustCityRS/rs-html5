// 789 obf: bootstrap.blz
export interface class_56 {
    // 789 obf: bootstrap.blz._hj
    method_741: () => number;

    // 789 obf: bootstrap.blz._vh
    method_785: () => unknown;

    // 789 obf: bootstrap.blz._vj
    method_786: () => unknown;

    // 789 obf: bootstrap.blz._bch
    serialize: () => { myID: number; field_898: unknown; field_901: unknown };
}

// 789 obf: bootstrap.blz.a
// 789 obf: bootstrap.blz
export const class_56 = (
    arg0:
        | {
              // 789 obf: bootstrap._hc
              myID: number;

              // 789 obf: bootstrap._uw
              field_898: unknown;

              // 789 obf: bootstrap._uy
              field_901: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_898?: never;
              field_901?: never;

              // 789 obf: bootstrap._jqj
              serializedModel: { myID: number; field_898: unknown; field_901: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_898 !== undefined && arg0.field_901 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_898;
        var3 = arg0.field_901;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_898;
        var3 = arg0.serializedModel.field_901;
    } else {
        throw new Error('1204 ');
    }

    const var4: class_56 = {
        // 789 obf: bootstrap.blz._hj
        method_741(): number {
            return var1;
        },

        // 789 obf: bootstrap.blz._vh
        method_785() {
            return var2;
        },

        // 789 obf: bootstrap.blz._vj
        method_786() {
            return var3;
        },

        // 789 obf: bootstrap.blz._bch
        serialize() {
            return {
                myID: var1,
                field_898: var2,
                field_901: var3
            };
        }
    };
    return var4;
};
