import { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.bze
export interface Js5HTTPQueue {
    // 858 obf: bootstrap.bze._ixh
    method_965: () => void;

    // 858 obf: bootstrap.bze._ixj
    method_966: (arg0: unknown) => void;

    // 858 obf: bootstrap.bze._ot
    requestGroup: (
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

// 858 obf: bootstrap.bze
export const Js5HTTPQueue = (arg0: {
    // 858 obf: bootstrap._geu
    httpBaseUrl: string;
    // 858 obf: bootstrap._qj
    modeGame: { id: number };
}) => {
    let var1: unknown;
    let var2: {
        // 858 obf: bootstrap.id
        id: number;
    };
    const var3 = 10;
    const var4 = 1e4;
    const var5 = 100;
    let var6 = 0;
    const var7 = new Array<undefined>(var3);
    const var8 = new Array<{ field_949: number } | undefined>(var3);
    const method_6464 = (): void => {
        for (let var1 = 0; var1 < var8.length; var1++) {
            const var2 = var8[var1];
            if (var2 !== undefined) {
                var2.field_949 -= var5;
                if (var2.field_949 <= 0) {
                    var8.splice(var1, 1);
                    var1--;
                    var6--;
                }
            }
        }
    };

    if (arg0.httpBaseUrl !== undefined && arg0.modeGame !== undefined) {
        var1 = arg0.httpBaseUrl;
        var2 = arg0.modeGame;
        setInterval(method_6464, var5);
    } else {
        throw new Error('1160 ');
    }

    const var10: Js5HTTPQueue = {
        method_965: method_6464,

        // 858 obf: bootstrap.bze._ixj
        method_966(arg0: unknown): void {
            var1 = arg0;
        },

        // 858 obf: bootstrap.bze._ot
        requestGroup(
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
                      // 858 obf: bootstrap._om
                      archiveId: unknown;
                      // 858 obf: bootstrap._ca
                      groupId: unknown;

                      // 858 obf: bootstrap._oq
                      method_828: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 858 obf: bootstrap._ixk
                      field_948: XMLHttpRequest;
                      // 858 obf: bootstrap._or
                      _or: unknown;
                      // 858 obf: bootstrap._oo
                      isUrgent: unknown;
                      // 858 obf: bootstrap._ixm
                      field_949: number;
                  }
                | undefined = undefined;

            if (var6 >= var3) {
                return false;
            }
            for (let var2_2 = 0; var2_2 < var8.length; var2_2++) {
                var1_2 = var8[var2_2] as
                    | {
                          // 858 obf: bootstrap._om
                          archiveId: unknown;
                          // 858 obf: bootstrap._ca
                          groupId: unknown;

                          // 858 obf: bootstrap._oq
                          method_828: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                          // 858 obf: bootstrap._ixk
                          field_948: XMLHttpRequest;
                          // 858 obf: bootstrap._or
                          _or: unknown;
                          // 858 obf: bootstrap._oo
                          isUrgent: unknown;
                          // 858 obf: bootstrap._ixm
                          field_949: number;
                      }
                    | undefined;
                if (var1_2 !== undefined) {
                    if (var1_2.archiveId === arg0 && var1_2.groupId === arg1) {
                        return;
                    }
                }
            }
            const var3_2 = new XMLHttpRequest();
            (var1_2 as
                | {
                      // 858 obf: bootstrap._om
                      archiveId: unknown;
                      // 858 obf: bootstrap._ca
                      groupId: unknown;

                      // 858 obf: bootstrap._oq
                      method_828: (arg0: unknown, arg1: unknown, arg2: null, arg3: unknown, arg4: unknown) => void;
                      // 858 obf: bootstrap._ixk
                      field_948: XMLHttpRequest;
                      // 858 obf: bootstrap._or
                      _or: unknown;
                      // 858 obf: bootstrap._oo
                      isUrgent: unknown;
                      // 858 obf: bootstrap._ixm
                      field_949: number;
                  }
                | {
                      field_948: XMLHttpRequest;
                      archiveId: unknown;
                      groupId: unknown;
                      method_828: unknown;
                      _or: unknown;
                      isUrgent: unknown;
                      field_949: number;
                  }
                | undefined) = {
                field_948: var3_2,
                archiveId: arg0,
                groupId: arg1,
                method_828: arg4,
                _or: arg5,
                isUrgent: arg3,
                field_949: var4
            };
            (var7.push as ((arg0: typeof var1_2) => number) & typeof var7.push)(var1_2);
            var8.push(var1_2);
            var3_2.onreadystatechange = () => {
                if (var3_2.readyState !== 4) {
                    return;
                }
                if (var3_2.status === 200) {
                    (method_6465 as ((arg0: typeof var1_2) => void) & typeof method_6465)(var1_2);
                } else {
                    var1_2!.method_828(arg0, arg1, null, arg3, arg5);
                    method_6466(var1_2, false);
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
    const method_6465 = (
        arg0:
            | {
                  // 858 obf: bootstrap._ixk
                  field_948: XMLHttpRequest;

                  // 858 obf: bootstrap._oq
                  method_828: (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void;
                  // 858 obf: bootstrap._om
                  archiveId: unknown;
                  // 858 obf: bootstrap._ca
                  groupId: unknown;
                  // 858 obf: bootstrap._oo
                  isUrgent: unknown;
                  // 858 obf: bootstrap._or
                  _or: unknown;
              }
            | undefined
    ): void => {
        const var1: ArrayBuffer | null = arg0!.field_948.response;
        if (var1 !== null && var1 !== undefined) {
            const var2 = new Packet(undefined, var1);
            arg0!.method_828(arg0!.archiveId, arg0!.groupId, var2, arg0!.isUrgent, arg0!._or);
            method_6466(arg0, true);
        } else {
            arg0!.method_828(arg0!.archiveId, arg0!.groupId, null, arg0!.isUrgent, arg0!._or);
            method_6466(arg0, false);
        }
    };

    const method_6466 = (arg0: unknown, arg1?: boolean) => {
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
        throw new Error('1161 ');
    };
    return var10;
};
