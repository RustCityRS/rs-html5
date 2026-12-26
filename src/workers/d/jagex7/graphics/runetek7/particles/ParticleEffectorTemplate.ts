// 831 obf: d.deg
export interface ParticleEffectorTemplate {
    // 831 obf: d.deg._ih
    method_5522: () => number;

    // 831 obf: d.deg._bax
    method_5911: () => unknown;

    // 831 obf: d.deg._baz
    method_5912: () => unknown;

    // 831 obf: d.deg._rv
    serialize: () => { myID: number; field_7762: unknown; field_7765: unknown };
}

// 831 obf: d.deg.a
// 831 obf: d.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 831 obf: d._he
              myID: number;

              // 831 obf: d._vs
              field_7762: unknown;

              // 831 obf: d._vt
              field_7765: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7762?: never;
              field_7765?: never;

              // 831 obf: d._kat
              serializedModel: { myID: number; field_7762: unknown; field_7765: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7762 !== undefined && arg0.field_7765 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7762;
        var3 = arg0.field_7765;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7762;
        var3 = arg0.serializedModel.field_7765;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 831 obf: d.deg._ih
        method_5522(): number {
            return var1;
        },

        // 831 obf: d.deg._bax
        method_5911() {
            return var2;
        },

        // 831 obf: d.deg._baz
        method_5912() {
            return var3;
        },

        // 831 obf: d.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7762: var2,
                field_7765: var3
            };
        }
    };
    return var4;
};
