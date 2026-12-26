// 858 obf: f.deg
export interface ParticleEffectorTemplate {
    // 858 obf: f.deg._ih
    method_4340: () => number;

    // 858 obf: f.deg._bax
    method_4735: () => unknown;

    // 858 obf: f.deg._baz
    method_4736: () => unknown;

    // 858 obf: f.deg._rv
    serialize: () => { myID: number; field_5974: unknown; field_5977: unknown };
}

// 858 obf: f.deg.a
// 858 obf: f.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 858 obf: f._hw
              myID: number;

              // 858 obf: f._bai
              field_5974: unknown;

              // 858 obf: f._bak
              field_5977: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_5974?: never;
              field_5977?: never;

              // 858 obf: f._hqh
              serializedModel: { myID: number; field_5974: unknown; field_5977: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_5974 !== undefined && arg0.field_5977 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_5974;
        var3 = arg0.field_5977;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_5974;
        var3 = arg0.serializedModel.field_5977;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 858 obf: f.deg._ih
        method_4340(): number {
            return var1;
        },

        // 858 obf: f.deg._bax
        method_4735() {
            return var2;
        },

        // 858 obf: f.deg._baz
        method_4736() {
            return var3;
        },

        // 858 obf: f.deg._rv
        serialize() {
            return {
                myID: var1,
                field_5974: var2,
                field_5977: var3
            };
        }
    };
    return var4;
};
