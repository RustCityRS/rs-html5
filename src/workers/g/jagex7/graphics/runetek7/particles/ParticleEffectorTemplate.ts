// 858 obf: g.ezh
export interface ParticleEffectorTemplate {
    // 858 obf: g.ezh._ih
    method_5279: () => number;

    // 858 obf: g.ezh._bax
    method_5548: () => unknown;

    // 858 obf: g.ezh._baz
    method_5549: () => unknown;

    // 858 obf: g.ezh._rv
    serialize: () => { myID: number; field_7187: unknown; field_7190: unknown };
}

// 858 obf: g.ezh.a
// 858 obf: g.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 858 obf: g._hw
              myID: number;

              // 858 obf: g._bai
              field_7187: unknown;

              // 858 obf: g._bak
              field_7190: unknown;
              field_6800?: never;
          }
        | {
              myID?: never;
              field_7187?: never;
              field_7190?: never;

              // 858 obf: g._hqh
              field_6800: { myID: number; field_7187: unknown; field_7190: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7187 !== undefined && arg0.field_7190 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7187;
        var3 = arg0.field_7190;
    } else if (arg0.field_6800 !== undefined) {
        var1 = arg0.field_6800.myID;
        var2 = arg0.field_6800.field_7187;
        var3 = arg0.field_6800.field_7190;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 858 obf: g.ezh._ih
        method_5279(): number {
            return var1;
        },

        // 858 obf: g.ezh._bax
        method_5548() {
            return var2;
        },

        // 858 obf: g.ezh._baz
        method_5549() {
            return var3;
        },

        // 858 obf: g.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_7187: var2,
                field_7190: var3
            };
        }
    };
    return var4;
};
