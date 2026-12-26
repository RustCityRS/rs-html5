// 831 obf: f.ezh
export interface ParticleEffectorTemplate {
    // 831 obf: f.ezh._ih
    method_6455: () => number;

    // 831 obf: f.ezh._bax
    method_6723: () => unknown;

    // 831 obf: f.ezh._baz
    method_6724: () => unknown;

    // 831 obf: f.ezh._rv
    serialize: () => { myID: number; field_8973: unknown; field_8976: unknown };
}

// 831 obf: f.ezh.a
// 831 obf: f.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 831 obf: f._he
              myID: number;

              // 831 obf: f._vs
              field_8973: unknown;

              // 831 obf: f._vt
              field_8976: unknown;
              field_8588?: never;
          }
        | {
              myID?: never;
              field_8973?: never;
              field_8976?: never;

              // 831 obf: f._hqh
              field_8588: { myID: number; field_8973: unknown; field_8976: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8973 !== undefined && arg0.field_8976 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8973;
        var3 = arg0.field_8976;
    } else if (arg0.field_8588 !== undefined) {
        var1 = arg0.field_8588.myID;
        var2 = arg0.field_8588.field_8973;
        var3 = arg0.field_8588.field_8976;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 831 obf: f.ezh._ih
        method_6455(): number {
            return var1;
        },

        // 831 obf: f.ezh._bax
        method_6723() {
            return var2;
        },

        // 831 obf: f.ezh._baz
        method_6724() {
            return var3;
        },

        // 831 obf: f.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8973: var2,
                field_8976: var3
            };
        }
    };
    return var4;
};
