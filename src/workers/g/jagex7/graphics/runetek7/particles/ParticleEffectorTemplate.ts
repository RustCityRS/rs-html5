// 854 obf: g.ezh
export interface ParticleEffectorTemplate {
    // 854 obf: g.ezh._ih
    method_6462: () => number;

    // 854 obf: g.ezh._bax
    method_6731: () => unknown;

    // 854 obf: g.ezh._baz
    method_6732: () => unknown;

    // 854 obf: g.ezh._rv
    serialize: () => { myID: number; field_8909: unknown; field_8912: unknown };
}

// 854 obf: g.ezh.a
// 854 obf: g.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 854 obf: g._hh
              myID: number;

              // 854 obf: g._vl
              field_8909: unknown;

              // 854 obf: g._vm
              field_8912: unknown;
              field_8524?: never;
          }
        | {
              myID?: never;
              field_8909?: never;
              field_8912?: never;

              // 854 obf: g._hqh
              field_8524: { myID: number; field_8909: unknown; field_8912: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8909 !== undefined && arg0.field_8912 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8909;
        var3 = arg0.field_8912;
    } else if (arg0.field_8524 !== undefined) {
        var1 = arg0.field_8524.myID;
        var2 = arg0.field_8524.field_8909;
        var3 = arg0.field_8524.field_8912;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 854 obf: g.ezh._ih
        method_6462(): number {
            return var1;
        },

        // 854 obf: g.ezh._bax
        method_6731() {
            return var2;
        },

        // 854 obf: g.ezh._baz
        method_6732() {
            return var3;
        },

        // 854 obf: g.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8909: var2,
                field_8912: var3
            };
        }
    };
    return var4;
};
