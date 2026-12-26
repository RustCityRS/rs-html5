// 783 obf: g.ezh
export interface ParticleEffectorTemplate {
    // 783 obf: g.ezh._ih
    method_6239: () => number;

    // 783 obf: g.ezh._bax
    method_6508: () => unknown;

    // 783 obf: g.ezh._baz
    method_6509: () => unknown;

    // 783 obf: g.ezh._rv
    serialize: () => { myID: number; field_8595: unknown; field_8598: unknown };
}

// 783 obf: g.ezh.a
// 783 obf: g.ezh
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 783 obf: g._ha
              myID: number;

              // 783 obf: g._vb
              field_8595: unknown;

              // 783 obf: g._vc
              field_8598: unknown;
              field_8208?: never;
          }
        | {
              myID?: never;
              field_8595?: never;
              field_8598?: never;

              // 783 obf: g._hqh
              field_8208: { myID: number; field_8595: unknown; field_8598: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_8595 !== undefined && arg0.field_8598 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_8595;
        var3 = arg0.field_8598;
    } else if (arg0.field_8208 !== undefined) {
        var1 = arg0.field_8208.myID;
        var2 = arg0.field_8208.field_8595;
        var3 = arg0.field_8208.field_8598;
    } else {
        throw new Error('2639 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 783 obf: g.ezh._ih
        method_6239(): number {
            return var1;
        },

        // 783 obf: g.ezh._bax
        method_6508() {
            return var2;
        },

        // 783 obf: g.ezh._baz
        method_6509() {
            return var3;
        },

        // 783 obf: g.ezh._rv
        serialize() {
            return {
                myID: var1,
                field_8595: var2,
                field_8598: var3
            };
        }
    };
    return var4;
};
