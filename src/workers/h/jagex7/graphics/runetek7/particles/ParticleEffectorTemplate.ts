// 855 obf: h.ezh
export interface ParticleEffectorTemplate {
    // 855 obf: h.ezh._ih
    method_6467: () => number;

    // 855 obf: h.ezh._bax
    method_6736: () => unknown;

    // 855 obf: h.ezh._baz
    method_6737: () => unknown;

    // 855 obf: h.ezh._rv
    serialize: () => { myID: number; field_8903: unknown; field_8906: unknown };
}

// 855 obf: h.ezh.a
// 855 obf: h.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 855 obf: h._he
              myID: number;

              // 855 obf: h._vh
              field_8903: unknown;

              // 855 obf: h._vi
              field_8906: unknown;
              field_8516?: never;
          }
        | {
              myID?: never;
              field_8903?: never;
              field_8906?: never;

              // 855 obf: h._hqh
              field_8516: { myID: number; field_8903: unknown; field_8906: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8903 !== undefined && arg0.field_8906 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8903;
        var3 = arg0.field_8906;
    } else if (arg0.field_8516 !== undefined) {
        var1 = arg0.field_8516.myID;
        var2 = arg0.field_8516.field_8903;
        var3 = arg0.field_8516.field_8906;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 855 obf: h.ezh._ih
        method_6467(): number {
            return var1;
        },

        // 855 obf: h.ezh._bax
        method_6736() {
            return var2;
        },

        // 855 obf: h.ezh._baz
        method_6737() {
            return var3;
        },

        // 855 obf: h.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8903: var2,
                field_8906: var3
            };
        }
    };
    return var4;
};
