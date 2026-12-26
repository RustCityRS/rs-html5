import { Packet } from '../../bytepacking/Packet';

// 855 obf: bootstrap.bzb
export interface Js5HTTPQueue {
    // 855 obf: bootstrap.bzb._ixm
    method_1529: () => void;

    // 855 obf: bootstrap.bzb._ixn
    method_1530: (arg0: unknown) => void;

    // 855 obf: bootstrap.bzb._ox
    method_1531: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ) => boolean | undefined;
}

// 855 obf: bootstrap.bzb
export const Js5HTTPQueue = (arg0: {
    // 855 obf: bootstrap._gft
    field_1721: string;
    // 855 obf: bootstrap._qm
    field_1722: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 855 obf: bootstrap.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_1726: number } | undefined>(var3);
    const method_7722 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_1726 -= var5;
                if (var2.field_1726 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.field_1721 !== undefined && arg0.field_1722 !== undefined) {
        var1 = arg0.field_1721;
        var2 = arg0.field_1722;
        setInterval(method_7722, var5);
    } else {
        throw new Error('1087 ');
    }

    const var10: Js5HTTPQueue = {
        method_1529: method_7722,

        // 855 obf: bootstrap.bzb._ixn
        method_1530(arg0: unknown): void {
            var1 = arg0;
        },

        // 855 obf: bootstrap.bzb._ox
        method_1531(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown,
            arg5: unknown,
            arg6?: unknown,
            arg7?: unknown
        ) {
            let var1_2:
                | {
                      // 855 obf: bootstrap._or
                      _or: unknown;
                      // 855 obf: bootstrap._cb
                      field_330: unknown;

                      // 855 obf: bootstrap._ov
                      method_1528: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 855 obf: bootstrap._ixp
                      field_1723: XMLHttpRequest;
                      // 855 obf: bootstrap._ow
                      field_1725: unknown;
                      // 855 obf: bootstrap._ot
                      field_1724: unknown;
                      // 855 obf: bootstrap._ixq
                      field_1726: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 855 obf: bootstrap._or
                          _or: unknown;
                          // 855 obf: bootstrap._cb
                          field_330: unknown;

                          // 855 obf: bootstrap._ov
                          method_1528: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 855 obf: bootstrap._ixp
                          field_1723: XMLHttpRequest;
                          // 855 obf: bootstrap._ow
                          field_1725: unknown;
                          // 855 obf: bootstrap._ot
                          field_1724: unknown;
                          // 855 obf: bootstrap._ixq
                          field_1726: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2._or === arg0 && var1_2.field_330 === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 855 obf: bootstrap._or
                      _or: unknown;
                      // 855 obf: bootstrap._cb
                      field_330: unknown;

                      // 855 obf: bootstrap._ov
                      method_1528: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 855 obf: bootstrap._ixp
                      field_1723: XMLHttpRequest;
                      // 855 obf: bootstrap._ow
                      field_1725: unknown;
                      // 855 obf: bootstrap._ot
                      field_1724: unknown;
                      // 855 obf: bootstrap._ixq
                      field_1726: number;
                  }
                | {
                      field_1723: XMLHttpRequest;
                      _or: unknown;
                      field_330: unknown;
                      method_1528: unknown;
                      field_1725: unknown;
                      field_1724: unknown;
                      field_1726: number;
                  }
                | undefined) = {
                field_1723: var3_2,
                _or: arg0,
                field_330: arg1,
                method_1528: arg4,
                field_1725: arg5,
                field_1724: arg3,
                field_1726: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_7723 as ((arg0: typeof var1_2) => void) & typeof method_7723)(var1_2);
                } else {
                    var1_2!.method_1528(arg0, arg1, null, arg3, arg5);
                    method_7724(var1_2, false);
                }
            };
            let var4_2: string;
            if (arg6 !== undefined && arg7 !== undefined) {
                var4_2 = '&c=' + arg6 + '&v=' + arg7;
            } else {
                var4_2 = '&cb=' + Date.now();
            }
            var3_2.open('GET', var1 + '/ms?m=' + var2.id + '&a=' + arg0 + '&g=' + arg1 + var4_2, true);
            var3_2.overrideMimeType('text/plain;charset=x-user-defined');
            var3_2.responseType = 'arraybuffer';
            var3_2.send(null);
            var6++;
            return true;
        }
    };
    const method_7723 = (
        arg0:
            | {
                  // 855 obf: bootstrap._ixp
                  field_1723: XMLHttpRequest;

                  // 855 obf: bootstrap._ov
                  method_1528: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 855 obf: bootstrap._or
                  _or: unknown;
                  // 855 obf: bootstrap._cb
                  field_330: unknown;
                  // 855 obf: bootstrap._ot
                  field_1724: unknown;
                  // 855 obf: bootstrap._ow
                  field_1725: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_1723.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = Packet(undefined, var1);
            arg0!.method_1528(arg0!._or, arg0!.field_330, var2, arg0!.field_1724, arg0!.field_1725);
            method_7724(arg0, true);
        } else {
            arg0!.method_1528(arg0!._or, arg0!.field_330, null, arg0!.field_1724, arg0!.field_1725);
            method_7724(arg0, false);
        }
    };

    const method_7724 = (arg0: unknown, arg1?: boolean) => {
        if (arg1 !== undefined && arg1 === true) {
            for (let var1 = 0; var1 < var8.length; var1++) {
                if (arg0 === var8[var1]) {
                    var8.splice(var1, 1);
                    break;
                }
            }
        }
        for (let var2 = 0; var2 < var7.length; var2++) {
            if (arg0 === var7[var2]) {
                var7.splice(var2, 1);
                var6--;
                return;
            }
        }
        throw new Error('1088 ');
    };
    return var10;
};
