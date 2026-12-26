import { Packet } from '../../bytepacking/Packet';

// 855 obf: i.bzb
export interface Js5HTTPQueue {
    // 855 obf: i.bzb._ixm
    method_7409: () => void;

    // 855 obf: i.bzb._ixn
    method_7410: (arg0: unknown) => void;

    // 855 obf: i.bzb._ox
    method_7411: (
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

// 855 obf: i.bzb
export const Js5HTTPQueue = (arg0: {
    // 855 obf: i._gft
    field_9785: string;
    // 855 obf: i._qm
    field_9786: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 855 obf: i.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_9792: number } | undefined>(var3);
    const method_8227 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_9792 -= var5;
                if (var2.field_9792 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.field_9785 !== undefined && arg0.field_9786 !== undefined) {
        var1 = arg0.field_9785;
        var2 = arg0.field_9786;
        setInterval(method_8227, var5);
    } else {
        throw new Error('1087 ');
    }

    const var10: Js5HTTPQueue = {
        method_7409: method_8227,

        // 855 obf: i.bzb._ixn
        method_7410(arg0: unknown): void {
            var1 = arg0;
        },

        // 855 obf: i.bzb._ox
        method_7411(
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
                      // 855 obf: i._or
                      field_9788: unknown;
                      // 855 obf: i._cb
                      field_9789: unknown;

                      // 855 obf: i._ov
                      method_7408: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 855 obf: i._ixp
                      field_9787: XMLHttpRequest;
                      // 855 obf: i._ow
                      field_9791: unknown;
                      // 855 obf: i._ot
                      field_9790: unknown;
                      // 855 obf: i._ixq
                      field_9792: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 855 obf: i._or
                          field_9788: unknown;
                          // 855 obf: i._cb
                          field_9789: unknown;

                          // 855 obf: i._ov
                          method_7408: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 855 obf: i._ixp
                          field_9787: XMLHttpRequest;
                          // 855 obf: i._ow
                          field_9791: unknown;
                          // 855 obf: i._ot
                          field_9790: unknown;
                          // 855 obf: i._ixq
                          field_9792: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2.field_9788 === arg0 && var1_2.field_9789 === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 855 obf: i._or
                      field_9788: unknown;
                      // 855 obf: i._cb
                      field_9789: unknown;

                      // 855 obf: i._ov
                      method_7408: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 855 obf: i._ixp
                      field_9787: XMLHttpRequest;
                      // 855 obf: i._ow
                      field_9791: unknown;
                      // 855 obf: i._ot
                      field_9790: unknown;
                      // 855 obf: i._ixq
                      field_9792: number;
                  }
                | {
                      field_9787: XMLHttpRequest;
                      field_9788: unknown;
                      field_9789: unknown;
                      method_7408: unknown;
                      field_9791: unknown;
                      field_9790: unknown;
                      field_9792: number;
                  }
                | undefined) = {
                field_9787: var3_2,
                field_9788: arg0,
                field_9789: arg1,
                method_7408: arg4,
                field_9791: arg5,
                field_9790: arg3,
                field_9792: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_8228 as ((arg0: typeof var1_2) => void) & typeof method_8228)(var1_2);
                } else {
                    var1_2!.method_7408(arg0, arg1, null, arg3, arg5);
                    method_8229(var1_2, false);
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
    const method_8228 = (
        arg0:
            | {
                  // 855 obf: i._ixp
                  field_9787: XMLHttpRequest;

                  // 855 obf: i._ov
                  method_7408: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 855 obf: i._or
                  field_9788: unknown;
                  // 855 obf: i._cb
                  field_9789: unknown;
                  // 855 obf: i._ot
                  field_9790: unknown;
                  // 855 obf: i._ow
                  field_9791: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_9787.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = new Packet(undefined, var1);
            arg0!.method_7408(arg0!.field_9788, arg0!.field_9789, var2, arg0!.field_9790, arg0!.field_9791);
            method_8229(arg0, true);
        } else {
            arg0!.method_7408(arg0!.field_9788, arg0!.field_9789, null, arg0!.field_9790, arg0!.field_9791);
            method_8229(arg0, false);
        }
    };

    const method_8229 = (arg0: unknown, arg1?: boolean) => {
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
