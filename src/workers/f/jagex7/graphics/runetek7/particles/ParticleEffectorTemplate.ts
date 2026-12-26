// 855 obf: f.deg
export interface ParticleEffectorTemplate {
    // 855 obf: f.deg._ih
    method_5540: () => number;

    // 855 obf: f.deg._bax
    method_5928: () => unknown;

    // 855 obf: f.deg._baz
    method_5929: () => unknown;

    // 855 obf: f.deg._rv
    serialize: () => { myID: number; field_7691: unknown; field_7694: unknown };
}

// 855 obf: f.deg.a
// 855 obf: f.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 855 obf: f._he
              myID: number;

              // 855 obf: f._vh
              field_7691: unknown;

              // 855 obf: f._vi
              field_7694: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7691?: never;
              field_7694?: never;

              // 855 obf: f._jys
              serializedModel: { myID: number; field_7691: unknown; field_7694: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7691 !== undefined && arg0.field_7694 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7691;
        var3 = arg0.field_7694;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7691;
        var3 = arg0.serializedModel.field_7694;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 855 obf: f.deg._ih
        method_5540(): number {
            return var1;
        },

        // 855 obf: f.deg._bax
        method_5928() {
            return var2;
        },

        // 855 obf: f.deg._baz
        method_5929() {
            return var3;
        },

        // 855 obf: f.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7691: var2,
                field_7694: var3
            };
        }
    };
    return var4;
};
