// 789 obf: e.deg
export interface ParticleEffectorTemplate {
    // 789 obf: e.deg._ih
    method_5392: () => number;

    // 789 obf: e.deg._bax
    method_5785: () => unknown;

    // 789 obf: e.deg._baz
    method_5786: () => unknown;

    // 789 obf: e.deg._rv
    serialize: () => { myID: number; field_7494: unknown; field_7497: unknown };
}

// 789 obf: e.deg.a
// 789 obf: e.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 789 obf: e._hc
              myID: number;

              // 789 obf: e._uw
              field_7494: unknown;

              // 789 obf: e._uy
              field_7497: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7494?: never;
              field_7497?: never;

              // 789 obf: e._jqj
              serializedModel: { myID: number; field_7494: unknown; field_7497: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7494 !== undefined && arg0.field_7497 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7494;
        var3 = arg0.field_7497;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7494;
        var3 = arg0.serializedModel.field_7497;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 789 obf: e.deg._ih
        method_5392(): number {
            return var1;
        },

        // 789 obf: e.deg._bax
        method_5785() {
            return var2;
        },

        // 789 obf: e.deg._baz
        method_5786() {
            return var3;
        },

        // 789 obf: e.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7494: var2,
                field_7497: var3
            };
        }
    };
    return var4;
};
