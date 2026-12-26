// 858 obf: bootstrap.bhs
export interface ParticleEffectorTemplate {
    // 858 obf: bootstrap.bhs._he
    method_87: () => number;

    // 858 obf: bootstrap.bhs._vu
    method_75: () => unknown;

    // 858 obf: bootstrap.bhs._vv
    method_76: () => unknown;

    // 858 obf: bootstrap.bhs._bdb
    serialize: () => { myID: number; field_88: unknown; field_91: unknown };
}

// 858 obf: bootstrap.bhs.a
// 858 obf: bootstrap.bhs
export const ParticleEffectorTemplate = (
    arg0:
        | {
              // 858 obf: bootstrap._gz
              myID: number;

              // 858 obf: bootstrap._vj
              field_88: unknown;

              // 858 obf: bootstrap._vk
              field_91: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_88?: never;
              field_91?: never;

              // 858 obf: bootstrap._jyw
              serializedModel: { myID: number; field_88: unknown; field_91: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_88 !== undefined && arg0.field_91 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_88;
        var3 = arg0.field_91;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_88;
        var3 = arg0.serializedModel.field_91;
    } else {
        throw new Error('1664 ');
    }

    const var4: ParticleEffectorTemplate = {
        // 858 obf: bootstrap.bhs._he
        method_87(): number {
            return var1;
        },

        // 858 obf: bootstrap.bhs._vu
        method_75() {
            return var2;
        },

        // 858 obf: bootstrap.bhs._vv
        method_76() {
            return var3;
        },

        // 858 obf: bootstrap.bhs._bdb
        serialize() {
            return {
                myID: var1,
                field_88: var2,
                field_91: var3
            };
        }
    };
    return var4;
};
