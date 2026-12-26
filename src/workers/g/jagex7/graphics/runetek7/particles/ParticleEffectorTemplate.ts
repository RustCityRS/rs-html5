// 822 obf: g.ezh
export interface ParticleEffectorTemplate {
    // 822 obf: g.ezh._ih
    method_6478: () => number;

    // 822 obf: g.ezh._bax
    method_6747: () => unknown;

    // 822 obf: g.ezh._baz
    method_6748: () => unknown;

    // 822 obf: g.ezh._rv
    serialize: () => { myID: number; field_8930: unknown; field_8933: unknown };
}

// 822 obf: g.ezh.a
// 822 obf: g.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 822 obf: g._he
              myID: number;

              // 822 obf: g._vd
              field_8930: unknown;

              // 822 obf: g._vf
              field_8933: unknown;
              field_8544?: never;
          }
        | {
              myID?: never;
              field_8930?: never;
              field_8933?: never;

              // 822 obf: g._hqh
              field_8544: { myID: number; field_8930: unknown; field_8933: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8930 !== undefined && arg0.field_8933 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8930;
        var3 = arg0.field_8933;
    } else if (arg0.field_8544 !== undefined) {
        var1 = arg0.field_8544.myID;
        var2 = arg0.field_8544.field_8930;
        var3 = arg0.field_8544.field_8933;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 822 obf: g.ezh._ih
        method_6478(): number {
            return var1;
        },

        // 822 obf: g.ezh._bax
        method_6747() {
            return var2;
        },

        // 822 obf: g.ezh._baz
        method_6748() {
            return var3;
        },

        // 822 obf: g.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8930: var2,
                field_8933: var3
            };
        }
    };
    return var4;
};
