import { Packet } from '../../bytepacking/Packet';

// 783 obf: h.brq
export interface Js5HTTPQueue {
    // 783 obf: h.brq._itv
    method_7216: () => void;

    // 783 obf: h.brq._itx
    method_7217: (arg0: unknown) => void;

    // 783 obf: h.brq._ou
    method_7201: (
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

// 783 obf: h.brq
export const Js5HTTPQueue = (arg0: {
    // 783 obf: h._ggz
    field_9538: string;
    // 783 obf: h._qg
    field_9539: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 783 obf: h.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_9541: number } | undefined>(var3);
    const method_7968 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_9541 -= var5;
                if (var2.field_9541 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.field_9538 !== undefined && arg0.field_9539 !== undefined) {
        var1 = arg0.field_9538;
        var2 = arg0.field_9539;
        setInterval(method_7968, var5);
    } else {
        throw new Error('1032 ');
    }

    const var10: Js5HTTPQueue = {
        method_7216: method_7968,

        // 783 obf: h.brq._itx
        method_7217(arg0: unknown): void {
            var1 = arg0;
        },

        // 783 obf: h.brq._ou
        method_7201(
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
                      // 783 obf: h._ol
                      field_9463: unknown;
                      // 783 obf: h._by
                      field_9464: unknown;

                      // 783 obf: h._or
                      method_7173: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 783 obf: h._itz
                      field_9540: XMLHttpRequest;
                      // 783 obf: h._ot
                      field_9467: unknown;
                      // 783 obf: h._oo
                      field_9465: unknown;
                      // 783 obf: h._iua
                      field_9541: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 783 obf: h._ol
                          field_9463: unknown;
                          // 783 obf: h._by
                          field_9464: unknown;

                          // 783 obf: h._or
                          method_7173: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 783 obf: h._itz
                          field_9540: XMLHttpRequest;
                          // 783 obf: h._ot
                          field_9467: unknown;
                          // 783 obf: h._oo
                          field_9465: unknown;
                          // 783 obf: h._iua
                          field_9541: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2.field_9463 === arg0 && var1_2.field_9464 === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 783 obf: h._ol
                      field_9463: unknown;
                      // 783 obf: h._by
                      field_9464: unknown;

                      // 783 obf: h._or
                      method_7173: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 783 obf: h._itz
                      field_9540: XMLHttpRequest;
                      // 783 obf: h._ot
                      field_9467: unknown;
                      // 783 obf: h._oo
                      field_9465: unknown;
                      // 783 obf: h._iua
                      field_9541: number;
                  }
                | {
                      field_9540: XMLHttpRequest;
                      field_9463: unknown;
                      field_9464: unknown;
                      method_7173: unknown;
                      field_9467: unknown;
                      field_9465: unknown;
                      field_9541: number;
                  }
                | undefined) = {
                field_9540: var3_2,
                field_9463: arg0,
                field_9464: arg1,
                method_7173: arg4,
                field_9467: arg5,
                field_9465: arg3,
                field_9541: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_7969 as ((arg0: typeof var1_2) => void) & typeof method_7969)(var1_2);
                } else {
                    var1_2!.method_7173(arg0, arg1, null, arg3, arg5);
                    method_7970(var1_2, false);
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
    const method_7969 = (
        arg0:
            | {
                  // 783 obf: h._itz
                  field_9540: XMLHttpRequest;

                  // 783 obf: h._or
                  method_7173: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 783 obf: h._ol
                  field_9463: unknown;
                  // 783 obf: h._by
                  field_9464: unknown;
                  // 783 obf: h._oo
                  field_9465: unknown;
                  // 783 obf: h._ot
                  field_9467: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_9540.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = Packet(undefined, var1);
            arg0!.method_7173(arg0!.field_9463, arg0!.field_9464, var2, arg0!.field_9465, arg0!.field_9467);
            method_7970(arg0, true);
        } else {
            arg0!.method_7173(arg0!.field_9463, arg0!.field_9464, null, arg0!.field_9465, arg0!.field_9467);
            method_7970(arg0, false);
        }
    };

    const method_7970 = (arg0: unknown, arg1?: boolean) => {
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
        throw new Error('1033 ');
    };
    return var10;
};
