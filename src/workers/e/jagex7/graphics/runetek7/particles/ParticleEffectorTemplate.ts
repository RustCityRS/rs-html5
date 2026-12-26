// 822 obf: e.deg
export interface ParticleEffectorTemplate {
    // 822 obf: e.deg._ih
    method_5545: () => number;

    // 822 obf: e.deg._bax
    method_5936: () => unknown;

    // 822 obf: e.deg._baz
    method_5937: () => unknown;

    // 822 obf: e.deg._rv
    serialize: () => { myID: number; field_7718: unknown; field_7721: unknown };
}

// 822 obf: e.deg.a
// 822 obf: e.deg
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 822 obf: e._he
              myID: number;

              // 822 obf: e._vd
              field_7718: unknown;

              // 822 obf: e._vf
              field_7721: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_7718?: never;
              field_7721?: never;

              // 822 obf: e._jvb
              serializedModel: { myID: number; field_7718: unknown; field_7721: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_7718 !== undefined && arg0.field_7721 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_7718;
        var3 = arg0.field_7721;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_7718;
        var3 = arg0.serializedModel.field_7721;
    } else {
        throw new Error('1915 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 822 obf: e.deg._ih
        method_5545(): number {
            return var1;
        },

        // 822 obf: e.deg._bax
        method_5936() {
            return var2;
        },

        // 822 obf: e.deg._baz
        method_5937() {
            return var3;
        },

        // 822 obf: e.deg._rv
        serialize() {
            return {
                myID: var1,
                field_7718: var2,
                field_7721: var3
            };
        }
    };
    return var4;
};
