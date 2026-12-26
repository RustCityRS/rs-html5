// 783 obf: e.deg
export interface ParticleEffectorTemplate {
    // 783 obf: e.deg._ih
    method_5310: () => number;

    // 783 obf: e.deg._bax
    method_5701: () => unknown;

    // 783 obf: e.deg._baz
    method_5702: () => unknown;

    // 783 obf: e.deg._rv
    serialize: () => { myID: number; field_7386: unknown; field_7389: unknown };
}

// 783 obf: e.deg.a
// 783 obf: e.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 783 obf: e._ha
              myID: number;

              // 783 obf: e._vb
              field_7386: unknown;

              // 783 obf: e._vc
              field_7389: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7386?: never;
              field_7389?: never;

              // 783 obf: e._jnw
              serializedModel: { myID: number; field_7386: unknown; field_7389: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7386 !== undefined && arg0.field_7389 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7386;
        var3 = arg0.field_7389;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7386;
        var3 = arg0.serializedModel.field_7389;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 783 obf: e.deg._ih
        method_5310(): number {
            return var1;
        },

        // 783 obf: e.deg._bax
        method_5701() {
            return var2;
        },

        // 783 obf: e.deg._baz
        method_5702() {
            return var3;
        },

        // 783 obf: e.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7386: var2,
                field_7389: var3
            };
        }
    };
    return var4;
};
