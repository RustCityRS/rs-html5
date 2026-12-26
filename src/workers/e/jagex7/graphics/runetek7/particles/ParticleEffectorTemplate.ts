// 780 obf: e.deg
export interface ParticleEffectorTemplate {
    // 780 obf: e.deg._ih
    method_5280: () => number;

    // 780 obf: e.deg._bax
    method_5673: () => unknown;

    // 780 obf: e.deg._baz
    method_5674: () => unknown;

    // 780 obf: e.deg._rv
    serialize: () => { myID: number; field_7356: unknown; field_7359: unknown };
}

// 780 obf: e.deg.a
// 780 obf: e.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 780 obf: e._gv
              myID: number;

              // 780 obf: e._ve
              field_7356: unknown;

              // 780 obf: e._vf
              field_7359: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7356?: never;
              field_7359?: never;

              // 780 obf: e._jnt
              serializedModel: { myID: number; field_7356: unknown; field_7359: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7356 !== undefined && arg0.field_7359 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7356;
        var3 = arg0.field_7359;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7356;
        var3 = arg0.serializedModel.field_7359;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 780 obf: e.deg._ih
        method_5280(): number {
            return var1;
        },

        // 780 obf: e.deg._bax
        method_5673() {
            return var2;
        },

        // 780 obf: e.deg._baz
        method_5674() {
            return var3;
        },

        // 780 obf: e.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7356: var2,
                field_7359: var3
            };
        }
    };
    return var4;
};
