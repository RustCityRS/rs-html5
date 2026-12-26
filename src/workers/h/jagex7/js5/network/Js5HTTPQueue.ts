import { Packet } from '../../bytepacking/Packet';

// 831 obf: h.bzp
export interface Js5HTTPQueue {
    // 831 obf: h.bzp._izn
    method_7387: () => void;

    // 831 obf: h.bzp._izp
    method_7388: (arg0: unknown) => void;

    // 831 obf: h.bzp._ph
    method_7389: (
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

// 831 obf: h.bzp
export const Js5HTTPQueue = (arg0: {
    // 831 obf: h._ghz
    field_9847: string;
    // 831 obf: h._qu
    field_9848: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 831 obf: h.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_9854: number } | undefined>(var3);
    const method_8211 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_9854 -= var5;
                if (var2.field_9854 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.field_9847 !== undefined && arg0.field_9848 !== undefined) {
        var1 = arg0.field_9847;
        var2 = arg0.field_9848;
        setInterval(method_8211, var5);
    } else {
        throw new Error('295 ');
    }

    const var10: Js5HTTPQueue = {
        method_7387: method_8211,

        // 831 obf: h.bzp._izp
        method_7388(arg0: unknown): void {
            var1 = arg0;
        },

        // 831 obf: h.bzp._ph
        method_7389(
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
                      // 831 obf: h._ou
                      field_9850: unknown;
                      // 831 obf: h._bz
                      field_9851: unknown;

                      // 831 obf: h._oz
                      method_7386: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 831 obf: h._izr
                      field_9849: XMLHttpRequest;
                      // 831 obf: h._pg
                      field_9853: unknown;
                      // 831 obf: h._ox
                      field_9852: unknown;
                      // 831 obf: h._izs
                      field_9854: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 831 obf: h._ou
                          field_9850: unknown;
                          // 831 obf: h._bz
                          field_9851: unknown;

                          // 831 obf: h._oz
                          method_7386: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 831 obf: h._izr
                          field_9849: XMLHttpRequest;
                          // 831 obf: h._pg
                          field_9853: unknown;
                          // 831 obf: h._ox
                          field_9852: unknown;
                          // 831 obf: h._izs
                          field_9854: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2.field_9850 === arg0 && var1_2.field_9851 === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 831 obf: h._ou
                      field_9850: unknown;
                      // 831 obf: h._bz
                      field_9851: unknown;

                      // 831 obf: h._oz
                      method_7386: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 831 obf: h._izr
                      field_9849: XMLHttpRequest;
                      // 831 obf: h._pg
                      field_9853: unknown;
                      // 831 obf: h._ox
                      field_9852: unknown;
                      // 831 obf: h._izs
                      field_9854: number;
                  }
                | {
                      field_9849: XMLHttpRequest;
                      field_9850: unknown;
                      field_9851: unknown;
                      method_7386: unknown;
                      field_9853: unknown;
                      field_9852: unknown;
                      field_9854: number;
                  }
                | undefined) = {
                field_9849: var3_2,
                field_9850: arg0,
                field_9851: arg1,
                method_7386: arg4,
                field_9853: arg5,
                field_9852: arg3,
                field_9854: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_8212 as ((arg0: typeof var1_2) => void) & typeof method_8212)(var1_2);
                } else {
                    var1_2!.method_7386(arg0, arg1, null, arg3, arg5);
                    method_8213(var1_2, false);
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
    const method_8212 = (
        arg0:
            | {
                  // 831 obf: h._izr
                  field_9849: XMLHttpRequest;

                  // 831 obf: h._oz
                  method_7386: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 831 obf: h._ou
                  field_9850: unknown;
                  // 831 obf: h._bz
                  field_9851: unknown;
                  // 831 obf: h._ox
                  field_9852: unknown;
                  // 831 obf: h._pg
                  field_9853: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_9849.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = Packet(undefined, var1);
            arg0!.method_7386(arg0!.field_9850, arg0!.field_9851, var2, arg0!.field_9852, arg0!.field_9853);
            method_8213(arg0, true);
        } else {
            arg0!.method_7386(arg0!.field_9850, arg0!.field_9851, null, arg0!.field_9852, arg0!.field_9853);
            method_8213(arg0, false);
        }
    };

    const method_8213 = (arg0: unknown, arg1?: boolean) => {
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
        throw new Error('296 ');
    };
    return var10;
};
