import { IndexedList } from '../../datastructure/IndexedList';

// 854 obf: bootstrap.kc

// 854 obf: bootstrap.kc

// 854 obf: bootstrap.kc.c
const field_5035 = false;
// 854 obf: bootstrap.kc.h
const field_5036 = false;
// 854 obf: bootstrap.kc.t
const field_5037 = false;
// 854 obf: bootstrap.kc.n
const field_5038 = {
    // 854 obf: bootstrap.kc.id
    id: 0,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : '',

    // 854 obf: bootstrap.kc._doq
    method_512(
        arg0: {
            // 854 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 854 obf: bootstrap.kc.o
const field_5039 = {
    // 854 obf: bootstrap.kc.id
    id: 1,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : '',

    // 854 obf: bootstrap.kc._doq
    method_512(
        arg0: {
            // 854 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.data
            data: undefined;
            // 854 obf: bootstrap.append
            append: undefined;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 854 obf: bootstrap.kc.m
const field_5040 = {
    // 854 obf: bootstrap.kc.id
    id: 2,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : '',

    // 854 obf: bootstrap.kc._doq
    method_512(
        arg0: {
            // 854 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 854 obf: bootstrap.kc.e
const field_5041 = {
    // 854 obf: bootstrap.kc.id
    id: 3,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : '',

    // 854 obf: bootstrap.kc._doq
    method_512(
        arg0: {
            // 854 obf: bootstrap._beq
            method_64: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_64(arg1.onSuccess, arg1.onError);
    }
};
// 854 obf: bootstrap.kc.j
const field_5042 = {
    // 854 obf: bootstrap.kc.id
    id: 4,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : ''
};
// 854 obf: bootstrap.kc.k
const field_5043 = {
    // 854 obf: bootstrap.kc.id
    id: 5,
    // 854 obf: bootstrap.kc.name
    name: false ? {} : '',

    // 854 obf: bootstrap.kc._doq
    method_512(
        arg0: {
            // 854 obf: bootstrap._dry
            method_1024: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_1024(arg1.onSuccess, arg1.onError);
    }
};
// 854 obf: bootstrap.kc.b
const field_5044: unknown[] = [];

// 854 obf: bootstrap.kc.q
const method_4464 = () => {
    const var1 = field_5044.pop();
    if (var1 === undefined) {
        return {
            requestType: undefined,
            filename: undefined,
            onSuccess: undefined,
            onError: undefined
        };
    } else {
        return var1;
    }
};

// 854 obf: bootstrap.kc.d
const method_4465 = (
    arg0:
        | {
              requestType: {
                  method_512: (
                      arg0: {
                          method_1021: () => unknown;
                          method_1023: () => unknown;
                          method_1221: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_1222: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_64: (arg0: unknown, arg1: unknown) => unknown;
                          method_1024: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_5044.push(arg0);
};
// 854 obf: bootstrap.kc.i
const field_5045: unknown[] = [];

// 854 obf: bootstrap.kc.g
const method_4466 = () => {
    const var1 = field_5045.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 854 obf: bootstrap.kc.s
const method_4467 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_5045.push(arg0);
};
// 854 obf: bootstrap.kc.a
const field_5046 = {};

// 854 obf: bootstrap.kc.r
// 854 obf: bootstrap.kc
export const DiskCache = ((arg0?: {
    // 854 obf: bootstrap._drx
    method_1023: () => void;

    // 854 obf: bootstrap._dru
    method_1021: () => string;

    // 854 obf: bootstrap._drv
    method_1022: () => void;

    // 854 obf: bootstrap._kd
    ready: () => unknown;

    // 854 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 854 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 854 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 854 obf: bootstrap._beq
    method_64: (arg0: () => void, arg1: unknown) => void;

    // 854 obf: bootstrap._dry
    method_1024: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 854 obf: bootstrap._drx
        method_1023: () => void;

        // 854 obf: bootstrap._dru
        method_1021: () => string;

        // 854 obf: bootstrap._drv
        method_1022: () => void;

        // 854 obf: bootstrap._kd
        ready: () => unknown;

        // 854 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 854 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 854 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 854 obf: bootstrap._beq
        method_64: (arg0: () => void, arg1: unknown) => void;

        // 854 obf: bootstrap._dry
        method_1024: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7737 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4464() as ReturnType<typeof method_4464> & {
            requestType: unknown;
            filename: unknown;
            onSuccess: unknown;
            onError: unknown;
        };
        var1.requestType = arg0;
        var1.filename = arg1;
        var1.onSuccess = arg2;
        var1.onError = arg3;
        (var3.push as ((arg0: typeof var1) => number) & typeof var3.push)(var1);
        return var1;
    };

    const method_7738 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7740 as ((arg0: typeof var3_2) => void) & typeof method_7740)(var3_2);
        }
    };

    const method_7739 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7740 as ((arg0: typeof var3_2) => void) & typeof method_7740)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7740 = (
        arg0:
            | {
                  // 854 obf: bootstrap.requestType
                  requestType: {
                      method_512: (
                          arg0: {
                              method_1021: () => string;
                              method_1023: () => void;
                              method_1221: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_1222: (arg0: unknown, arg1: unknown) => boolean;
                              writeFile: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3?: (arg0: unknown) => unknown,
                                  arg4?: (arg0: unknown, arg1: unknown) => unknown
                              ) => undefined;
                              readFile: (
                                  arg0: unknown,
                                  arg1?: (arg0: unknown, arg1: unknown) => unknown,
                                  arg2?: (arg0: unknown, arg1: unknown) => unknown
                              ) => undefined;
                              deleteFile: (
                                  arg0: unknown,
                                  arg1?: (arg0: unknown) => unknown,
                                  arg2?: (arg0: unknown, arg1: unknown) => unknown
                              ) => undefined;
                              method_64: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_1024: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_512 === undefined) {
            throw new Error('1233 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_512 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4465 as ((arg0_2: typeof arg0) => void) & typeof method_4465)(arg0);
    };

    const method_7741 = (): void => {
        var2 = new IndexedList();
    };

    const method_7742 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 854 obf: bootstrap.filename
                  filename: unknown;
                  // 854 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.method_517() as
                | {
                      // 854 obf: bootstrap.filename
                      filename: unknown;
                      // 854 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.method_518() as
                | {
                      // 854 obf: bootstrap.filename
                      filename: unknown;
                      // 854 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4467 as ((arg0: typeof var1) => void) & typeof method_4467)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4466() as
                | {
                      // 854 obf: bootstrap.filename
                      filename: unknown;
                      // 854 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_842(var1);
        }
    };

    const method_7743 = (arg0: unknown) => {
        for (let var1 = var2.method_517(); var1 !== undefined; var1 = var2.method_518()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('1234 ');
    }
    var1 = arg0;
    var1.method_1022 = method_7738;
    method_7741();

    const var7 = {
        // 854 obf: bootstrap.kc._dru
        method_1021(): string {
            return var6;
        },

        // 854 obf: bootstrap.kc._drx
        method_1023(): void {
            var1.method_1023();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_1021();
        },

        method_1221: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 854 obf: bootstrap.kc.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_5042;
            }
            return method_7743(arg0);
        },

        // 854 obf: bootstrap.kc._hck
        method_1222(arg0: unknown, arg1: unknown): boolean {
            if (method_7743(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 854 obf: bootstrap.kc.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7743(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7737(field_5039, arg0, arg3, arg4) as ReturnType<typeof method_7737> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7742(arg0, field_5039);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7744(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7744(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 854 obf: bootstrap.kc.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7743(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7737(field_5038, arg0, arg1, arg2);
                return;
            }
            method_7742(arg0, field_5038);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7744(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7744(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 854 obf: bootstrap.kc.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7743(arg0) !== undefined) {
                method_7737(field_5040, arg0, arg1, arg2);
                return;
            }
            method_7742(arg0, field_5040);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7744(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7744(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 854 obf: bootstrap.kc._beq
        method_64(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4464() as ReturnType<typeof method_4464> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_512: (
                            arg0: {
                                // 854 obf: bootstrap._beq
                                method_64: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 854 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 854 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_5041;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7737(field_5041, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_64((): void => {
                method_7741();
                var5 = false;
                var4 = false;
                method_7738();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 854 obf: bootstrap.kc._dry
        method_1024(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7737(field_5043, undefined, arg0, arg1);
                return;
            }
            var1.method_1024(arg0, arg1);
        }
    } as {
        // 854 obf: bootstrap.kc._dru
        method_1021: () => string;

        // 854 obf: bootstrap.kc._drx
        method_1023: () => void;

        // 854 obf: bootstrap.kc._hci
        method_1221: () => unknown;

        // 854 obf: bootstrap.kc._kd
        ready: () => unknown;

        // 854 obf: bootstrap.kc.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 854 obf: bootstrap.kc._hck
        method_1222: (arg0: unknown, arg1: unknown) => boolean;

        // 854 obf: bootstrap.kc.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 854 obf: bootstrap.kc.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 854 obf: bootstrap.kc.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 854 obf: bootstrap.kc._beq
        method_64: (arg0: () => void, arg1: unknown) => undefined;

        // 854 obf: bootstrap.kc._dry
        method_1024: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7744 = (arg0: unknown): void => {
        method_7742(arg0, undefined);
        method_7739(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_1023: () => void;
    method_1021: () => unknown;
    method_1022: () => void;
    ready: () => unknown;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;
    method_64: (arg0: () => void, arg1: unknown) => void;
    method_1024: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_1021: () => string;
    method_1023: () => void;
    method_1221: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_1222: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_64: (arg0: () => void, arg1: unknown) => undefined;
    method_1024: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 854 obf: bootstrap.kc.printStacks
    printStacks: () => void;
    // 854 obf: bootstrap.kc._hcm
    field_1334: {
        id: number;
        name: string;
        method_512: (
            arg0: {
                // 854 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 854 obf: bootstrap.filename
                filename: unknown;
                // 854 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 854 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 854 obf: bootstrap.kc.WRITE
    WRITE: {
        id: number;
        name: string;
        method_512: (
            arg0: {
                // 854 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 854 obf: bootstrap.filename
                filename: unknown;
                // 854 obf: bootstrap.data
                data: undefined;
                // 854 obf: bootstrap.append
                append: undefined;
                // 854 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 854 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 854 obf: bootstrap.kc.DELETE
    DELETE: {
        id: number;
        name: string;
        method_512: (
            arg0: {
                // 854 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 854 obf: bootstrap.filename
                filename: unknown;
                // 854 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 854 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 854 obf: bootstrap.kc.RESET
    RESET: {
        id: number;
        name: string;
        method_512: (
            arg0: {
                // 854 obf: bootstrap._beq
                method_64: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 854 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 854 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 854 obf: bootstrap.kc._hcn
    field_1335: {
        id: number;
        name: string;
        method_512: (
            arg0: {
                // 854 obf: bootstrap._dry
                method_1024: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 854 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 854 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 854 obf: bootstrap.kc.BUSY
    BUSY: { id: number; name: string };
};

// 854 obf: bootstrap.kc.printStacks
DiskCache.printStacks = (): void => {};
// 854 obf: bootstrap.kc._hcm
DiskCache.field_1334 = field_5038 as {
    id: number;
    name: string;
    method_512: (
        arg0: {
            // 854 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 854 obf: bootstrap.kc.WRITE
DiskCache.WRITE = field_5039 as {
    id: number;
    name: string;
    method_512: (
        arg0: {
            // 854 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.data
            data: undefined;
            // 854 obf: bootstrap.append
            append: undefined;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 854 obf: bootstrap.kc.DELETE
DiskCache.DELETE = field_5040 as {
    id: number;
    name: string;
    method_512: (
        arg0: {
            // 854 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.filename
            filename: unknown;
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 854 obf: bootstrap.kc.RESET
DiskCache.RESET = field_5041 as {
    id: number;
    name: string;
    method_512: (
        arg0: {
            // 854 obf: bootstrap._beq
            method_64: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 854 obf: bootstrap.kc._hcn
DiskCache.field_1335 = field_5043 as {
    id: number;
    name: string;
    method_512: (
        arg0: {
            // 854 obf: bootstrap._dry
            method_1024: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 854 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 854 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 854 obf: bootstrap.kc.BUSY
DiskCache.BUSY = field_5042 as { id: number; name: string };
