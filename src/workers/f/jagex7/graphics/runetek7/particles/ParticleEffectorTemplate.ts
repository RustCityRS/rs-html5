// 854 obf: f.deg
export interface ParticleEffectorTemplate {
    // 854 obf: f.deg._ih
    method_5532: () => number;

    // 854 obf: f.deg._bax
    method_5922: () => unknown;

    // 854 obf: f.deg._baz
    method_5923: () => unknown;

    // 854 obf: f.deg._rv
    serialize: () => { myID: number; field_7698: unknown; field_7701: unknown };
}

// 854 obf: f.deg.a
// 854 obf: f.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 854 obf: f._hh
              myID: number;

              // 854 obf: f._vl
              field_7698: unknown;

              // 854 obf: f._vm
              field_7701: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7698?: never;
              field_7701?: never;

              // 854 obf: f._jyf
              serializedModel: { myID: number; field_7698: unknown; field_7701: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7698 !== undefined && arg0.field_7701 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7698;
        var3 = arg0.field_7701;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7698;
        var3 = arg0.serializedModel.field_7701;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 854 obf: f.deg._ih
        method_5532(): number {
            return var1;
        },

        // 854 obf: f.deg._bax
        method_5922() {
            return var2;
        },

        // 854 obf: f.deg._baz
        method_5923() {
            return var3;
        },

        // 854 obf: f.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7698: var2,
                field_7701: var3
            };
        }
    };
    return var4;
};
