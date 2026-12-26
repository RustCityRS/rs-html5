import { Packet } from '../../bytepacking/Packet';

// 854 obf: bootstrap.gu
export interface Js5HTTPQueue {
    // 854 obf: bootstrap.gu._ixj
    method_1153: () => void;

    // 854 obf: bootstrap.gu._ixk
    method_1154: (arg0: unknown) => void;

    // 854 obf: bootstrap.gu._pd
    method_1127: (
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

// 854 obf: bootstrap.gu
export const Js5HTTPQueue = (arg0: {
    // 854 obf: bootstrap._gga
    field_1176: string;
    // 854 obf: bootstrap._qt
    field_1177: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 854 obf: bootstrap.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_1179: number } | undefined>(var3);
    const method_7728 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_1179 -= var5;
                if (var2.field_1179 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.field_1176 !== undefined && arg0.field_1177 !== undefined) {
        var1 = arg0.field_1176;
        var2 = arg0.field_1177;
        setInterval(method_7728, var5);
    } else {
        throw new Error('1296 ');
    }

    const var10: Js5HTTPQueue = {
        method_1153: method_7728,

        // 854 obf: bootstrap.gu._ixk
        method_1154(arg0: unknown): void {
            var1 = arg0;
        },

        // 854 obf: bootstrap.gu._pd
        method_1127(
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
                      // 854 obf: bootstrap._os
                      field_1147: unknown;
                      // 854 obf: bootstrap._by
                      field_587: unknown;

                      // 854 obf: bootstrap._oy
                      method_1114: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 854 obf: bootstrap._ixl
                      field_1178: XMLHttpRequest;
                      // 854 obf: bootstrap._oz
                      field_1150: unknown;
                      // 854 obf: bootstrap._ow
                      field_1148: unknown;
                      // 854 obf: bootstrap._ixn
                      field_1179: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 854 obf: bootstrap._os
                          field_1147: unknown;
                          // 854 obf: bootstrap._by
                          field_587: unknown;

                          // 854 obf: bootstrap._oy
                          method_1114: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 854 obf: bootstrap._ixl
                          field_1178: XMLHttpRequest;
                          // 854 obf: bootstrap._oz
                          field_1150: unknown;
                          // 854 obf: bootstrap._ow
                          field_1148: unknown;
                          // 854 obf: bootstrap._ixn
                          field_1179: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2.field_1147 === arg0 && var1_2.field_587 === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 854 obf: bootstrap._os
                      field_1147: unknown;
                      // 854 obf: bootstrap._by
                      field_587: unknown;

                      // 854 obf: bootstrap._oy
                      method_1114: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 854 obf: bootstrap._ixl
                      field_1178: XMLHttpRequest;
                      // 854 obf: bootstrap._oz
                      field_1150: unknown;
                      // 854 obf: bootstrap._ow
                      field_1148: unknown;
                      // 854 obf: bootstrap._ixn
                      field_1179: number;
                  }
                | {
                      field_1178: XMLHttpRequest;
                      field_1147: unknown;
                      field_587: unknown;
                      method_1114: unknown;
                      field_1150: unknown;
                      field_1148: unknown;
                      field_1179: number;
                  }
                | undefined) = {
                field_1178: var3_2,
                field_1147: arg0,
                field_587: arg1,
                method_1114: arg4,
                field_1150: arg5,
                field_1148: arg3,
                field_1179: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_7729 as ((arg0: typeof var1_2) => void) & typeof method_7729)(var1_2);
                } else {
                    var1_2!.method_1114(arg0, arg1, null, arg3, arg5);
                    method_7730(var1_2, false);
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
    const method_7729 = (
        arg0:
            | {
                  // 854 obf: bootstrap._ixl
                  field_1178: XMLHttpRequest;

                  // 854 obf: bootstrap._oy
                  method_1114: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 854 obf: bootstrap._os
                  field_1147: unknown;
                  // 854 obf: bootstrap._by
                  field_587: unknown;
                  // 854 obf: bootstrap._ow
                  field_1148: unknown;
                  // 854 obf: bootstrap._oz
                  field_1150: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_1178.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = Packet(undefined, var1);
            arg0!.method_1114(arg0!.field_1147, arg0!.field_587, var2, arg0!.field_1148, arg0!.field_1150);
            method_7730(arg0, true);
        } else {
            arg0!.method_1114(arg0!.field_1147, arg0!.field_587, null, arg0!.field_1148, arg0!.field_1150);
            method_7730(arg0, false);
        }
    };

    const method_7730 = (arg0: unknown, arg1?: boolean) => {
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
        throw new Error('1297 ');
    };
    return var10;
};
