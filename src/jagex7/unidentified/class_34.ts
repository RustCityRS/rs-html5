// 822 obf: bootstrap.bll
export interface class_34 {
    // 822 obf: bootstrap.bll._hm
    method_681: () => number;

    // 822 obf: bootstrap.bll._vo
    method_367: () => unknown;

    // 822 obf: bootstrap.bll._vp
    method_368: () => unknown;

    // 822 obf: bootstrap.bll._bdd
    serialize: () => { myID: number; field_714: unknown; field_717: unknown };
}

// 822 obf: bootstrap.bll.a
// 822 obf: bootstrap.bll
export const class_34 = (
    arg0:
        | {
              // 822 obf: bootstrap._he
              myID: number;

              // 822 obf: bootstrap._vd
              field_714: unknown;

              // 822 obf: bootstrap._vf
              field_717: unknown;
              serializedModel?: never;
          }
        | {
              myID?: never;
              field_714?: never;
              field_717?: never;

              // 822 obf: bootstrap._jvb
              serializedModel: { myID: number; field_714: unknown; field_717: unknown };
          }
) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    if (arg0.myID !== undefined && arg0.field_714 !== undefined && arg0.field_717 !== undefined) {
        var1 = arg0.myID;
        var2 = arg0.field_714;
        var3 = arg0.field_717;
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.myID;
        var2 = arg0.serializedModel.field_714;
        var3 = arg0.serializedModel.field_717;
    } else {
        throw new Error('1521 ');
    }

    const var4: class_34 = {
        // 822 obf: bootstrap.bll._hm
        method_681(): number {
            return var1;
        },

        // 822 obf: bootstrap.bll._vo
        method_367() {
            return var2;
        },

        // 822 obf: bootstrap.bll._vp
        method_368() {
            return var3;
        },

        // 822 obf: bootstrap.bll._bdd
        serialize() {
            return {
                myID: var1,
                field_714: var2,
                field_717: var3
            };
        }
    };
    return var4;
};
