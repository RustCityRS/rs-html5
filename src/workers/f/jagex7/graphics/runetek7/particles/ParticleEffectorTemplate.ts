// 789 obf: f.ezh
export interface ParticleEffectorTemplate {
    // 789 obf: f.ezh._ih
    method_6323: () => number;

    // 789 obf: f.ezh._bax
    method_6592: () => unknown;

    // 789 obf: f.ezh._baz
    method_6593: () => unknown;

    // 789 obf: f.ezh._rv
    serialize: () => { myID: number; field_8701: unknown; field_8704: unknown };
}

// 789 obf: f.ezh.a
// 789 obf: f.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 789 obf: f._hc
              myID: number;

              // 789 obf: f._uw
              field_8701: unknown;

              // 789 obf: f._uy
              field_8704: unknown;
              field_8317?: never;
          }
        | {
              myID?: never;
              field_8701?: never;
              field_8704?: never;

              // 789 obf: f._hqh
              field_8317: { myID: number; field_8701: unknown; field_8704: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8701 !== undefined && arg0.field_8704 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8701;
        var3 = arg0.field_8704;
    } else if (arg0.field_8317 !== undefined) {
        var1 = arg0.field_8317.myID;
        var2 = arg0.field_8317.field_8701;
        var3 = arg0.field_8317.field_8704;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 789 obf: f.ezh._ih
        method_6323(): number {
            return var1;
        },

        // 789 obf: f.ezh._bax
        method_6592() {
            return var2;
        },

        // 789 obf: f.ezh._baz
        method_6593() {
            return var3;
        },

        // 789 obf: f.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8701: var2,
                field_8704: var3
            };
        }
    };
    return var4;
};
