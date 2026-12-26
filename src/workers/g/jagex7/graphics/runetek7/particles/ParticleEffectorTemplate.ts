// 780 obf: g.ezh
export interface ParticleEffectorTemplate {
    // 780 obf: g.ezh._ih
    method_6212: () => number;

    // 780 obf: g.ezh._bax
    method_6481: () => unknown;

    // 780 obf: g.ezh._baz
    method_6482: () => unknown;

    // 780 obf: g.ezh._rv
    serialize: () => { myID: number; field_8567: unknown; field_8570: unknown };
}

// 780 obf: g.ezh.a
// 780 obf: g.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 780 obf: g._gv
              myID: number;

              // 780 obf: g._ve
              field_8567: unknown;

              // 780 obf: g._vf
              field_8570: unknown;
              field_8180?: never;
          }
        | {
              myID?: never;
              field_8567?: never;
              field_8570?: never;

              // 780 obf: g._hqh
              field_8180: { myID: number; field_8567: unknown; field_8570: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8567 !== undefined && arg0.field_8570 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8567;
        var3 = arg0.field_8570;
    } else if (arg0.field_8180 !== undefined) {
        var1 = arg0.field_8180.myID;
        var2 = arg0.field_8180.field_8567;
        var3 = arg0.field_8180.field_8570;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 780 obf: g.ezh._ih
        method_6212(): number {
            return var1;
        },

        // 780 obf: g.ezh._bax
        method_6481() {
            return var2;
        },

        // 780 obf: g.ezh._baz
        method_6482() {
            return var3;
        },

        // 780 obf: g.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8567: var2,
                field_8570: var3
            };
        }
    };
    return var4;
};
