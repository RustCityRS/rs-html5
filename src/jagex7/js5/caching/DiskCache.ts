import { IndexedList } from '../../datastructure/IndexedList';

// 789 obf: bootstrap.bek

// 789 obf: bootstrap.bek

// 789 obf: bootstrap.bek.c
const field_4937 = false;
// 789 obf: bootstrap.bek.g
const field_4938 = false;
// 789 obf: bootstrap.bek.s
const field_4939 = false;
// 789 obf: bootstrap.bek.q
const field_4940 = {
    // 789 obf: bootstrap.bek.id
    id: 0,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : '',

    // 789 obf: bootstrap.bek._dpj
    method_516(
        arg0: {
            // 789 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 789 obf: bootstrap.bek.k
const field_4941 = {
    // 789 obf: bootstrap.bek.id
    id: 1,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : '',

    // 789 obf: bootstrap.bek._dpj
    method_516(
        arg0: {
            // 789 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.data
            data: undefined;
            // 789 obf: bootstrap.append
            append: undefined;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 789 obf: bootstrap.bek.j
const field_4942 = {
    // 789 obf: bootstrap.bek.id
    id: 2,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : '',

    // 789 obf: bootstrap.bek._dpj
    method_516(
        arg0: {
            // 789 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 789 obf: bootstrap.bek.e
const field_4943 = {
    // 789 obf: bootstrap.bek.id
    id: 3,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : '',

    // 789 obf: bootstrap.bek._dpj
    method_516(
        arg0: {
            // 789 obf: bootstrap._bkh
            method_444: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_444(arg1.onSuccess, arg1.onError);
    }
};
// 789 obf: bootstrap.bek.i
const field_4944 = {
    // 789 obf: bootstrap.bek.id
    id: 4,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : ''
};
// 789 obf: bootstrap.bek.o
const field_4945 = {
    // 789 obf: bootstrap.bek.id
    id: 5,
    // 789 obf: bootstrap.bek.name
    name: false ? {} : '',

    // 789 obf: bootstrap.bek._dpj
    method_516(
        arg0: {
            // 789 obf: bootstrap._dsr
            method_1124: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_1124(arg1.onSuccess, arg1.onError);
    }
};
// 789 obf: bootstrap.bek.b
const field_4946: unknown[] = [];

// 789 obf: bootstrap.bek.m
const method_4389 = () => {
    const var1 = field_4946.pop();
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

// 789 obf: bootstrap.bek.d
const method_4390 = (
    arg0:
        | {
              requestType: {
                  method_516: (
                      arg0: {
                          method_1126: () => unknown;
                          method_1125: () => unknown;
                          method_1128: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_1129: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_444: (arg0: unknown, arg1: unknown) => unknown;
                          method_1124: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_4946.push(arg0);
};
// 789 obf: bootstrap.bek.h
const field_4947: unknown[] = [];

// 789 obf: bootstrap.bek.f
const method_4391 = () => {
    const var1 = field_4947.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 789 obf: bootstrap.bek.r
const method_4392 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_4947.push(arg0);
};
// 789 obf: bootstrap.bek.a
const field_4948 = {};

// 789 obf: bootstrap.bek.n
// 789 obf: bootstrap.bek
export const DiskCache = ((arg0?: {
    // 789 obf: bootstrap._dsq
    method_1125: () => void;

    // 789 obf: bootstrap._dsm
    method_1126: () => string;

    // 789 obf: bootstrap._dso
    method_1127: () => void;

    // 789 obf: bootstrap._jv
    ready: () => unknown;

    // 789 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 789 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 789 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 789 obf: bootstrap._bkh
    method_444: (arg0: () => void, arg1: unknown) => void;

    // 789 obf: bootstrap._dsr
    method_1124: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 789 obf: bootstrap._dsq
        method_1125: () => void;

        // 789 obf: bootstrap._dsm
        method_1126: () => string;

        // 789 obf: bootstrap._dso
        method_1127: () => void;

        // 789 obf: bootstrap._jv
        ready: () => unknown;

        // 789 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 789 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 789 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 789 obf: bootstrap._bkh
        method_444: (arg0: () => void, arg1: unknown) => void;

        // 789 obf: bootstrap._dsr
        method_1124: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7512 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4389() as ReturnType<typeof method_4389> & {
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

    const method_7513 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7515 as ((arg0: typeof var3_2) => void) & typeof method_7515)(var3_2);
        }
    };

    const method_7514 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7515 as ((arg0: typeof var3_2) => void) & typeof method_7515)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7515 = (
        arg0:
            | {
                  // 789 obf: bootstrap.requestType
                  requestType: {
                      method_516: (
                          arg0: {
                              method_1126: () => string;
                              method_1125: () => void;
                              method_1128: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_1129: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_444: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_1124: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_516 === undefined) {
            throw new Error('662 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_516 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4390 as ((arg0_2: typeof arg0) => void) & typeof method_4390)(arg0);
    };

    const method_7516 = (): void => {
        var2 = new IndexedList();
    };

    const method_7517 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 789 obf: bootstrap.filename
                  filename: unknown;
                  // 789 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.method_150() as
                | {
                      // 789 obf: bootstrap.filename
                      filename: unknown;
                      // 789 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.method_151() as
                | {
                      // 789 obf: bootstrap.filename
                      filename: unknown;
                      // 789 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4392 as ((arg0: typeof var1) => void) & typeof method_4392)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4391() as
                | {
                      // 789 obf: bootstrap.filename
                      filename: unknown;
                      // 789 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_519(var1);
        }
    };

    const method_7518 = (arg0: unknown) => {
        for (let var1 = var2.method_150(); var1 !== undefined; var1 = var2.method_151()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('663 ');
    }
    var1 = arg0;
    var1.method_1127 = method_7513;
    method_7516();

    const var7 = {
        // 789 obf: bootstrap.bek._dsm
        method_1126(): string {
            return var6;
        },

        // 789 obf: bootstrap.bek._dsq
        method_1125(): void {
            var1.method_1125();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_1126();
        },

        method_1128: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 789 obf: bootstrap.bek.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_4944;
            }
            return method_7518(arg0);
        },

        // 789 obf: bootstrap.bek._gyh
        method_1129(arg0: unknown, arg1: unknown): boolean {
            if (method_7518(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 789 obf: bootstrap.bek.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7518(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7512(field_4941, arg0, arg3, arg4) as ReturnType<typeof method_7512> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7517(arg0, field_4941);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7519(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7519(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 789 obf: bootstrap.bek.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7518(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7512(field_4940, arg0, arg1, arg2);
                return;
            }
            method_7517(arg0, field_4940);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7519(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7519(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 789 obf: bootstrap.bek.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7518(arg0) !== undefined) {
                method_7512(field_4942, arg0, arg1, arg2);
                return;
            }
            method_7517(arg0, field_4942);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7519(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7519(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 789 obf: bootstrap.bek._bkh
        method_444(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4389() as ReturnType<typeof method_4389> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_516: (
                            arg0: {
                                // 789 obf: bootstrap._bkh
                                method_444: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 789 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 789 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_4943;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7512(field_4943, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_444((): void => {
                method_7516();
                var5 = false;
                var4 = false;
                method_7513();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 789 obf: bootstrap.bek._dsr
        method_1124(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7512(field_4945, undefined, arg0, arg1);
                return;
            }
            var1.method_1124(arg0, arg1);
        }
    } as {
        // 789 obf: bootstrap.bek._dsm
        method_1126: () => string;

        // 789 obf: bootstrap.bek._dsq
        method_1125: () => void;

        // 789 obf: bootstrap.bek._gyf
        method_1128: () => unknown;

        // 789 obf: bootstrap.bek._jv
        ready: () => unknown;

        // 789 obf: bootstrap.bek.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 789 obf: bootstrap.bek._gyh
        method_1129: (arg0: unknown, arg1: unknown) => boolean;

        // 789 obf: bootstrap.bek.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 789 obf: bootstrap.bek.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 789 obf: bootstrap.bek.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 789 obf: bootstrap.bek._bkh
        method_444: (arg0: () => void, arg1: unknown) => undefined;

        // 789 obf: bootstrap.bek._dsr
        method_1124: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7519 = (arg0: unknown): void => {
        method_7517(arg0, undefined);
        method_7514(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_1125: () => void;
    method_1126: () => unknown;
    method_1127: () => void;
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
    method_444: (arg0: () => void, arg1: unknown) => void;
    method_1124: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_1126: () => string;
    method_1125: () => void;
    method_1128: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_1129: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_444: (arg0: () => void, arg1: unknown) => undefined;
    method_1124: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 789 obf: bootstrap.bek.printStacks
    printStacks: () => void;
    // 789 obf: bootstrap.bek._gyj
    field_1215: {
        id: number;
        name: string;
        method_516: (
            arg0: {
                // 789 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 789 obf: bootstrap.filename
                filename: unknown;
                // 789 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 789 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 789 obf: bootstrap.bek.WRITE
    WRITE: {
        id: number;
        name: string;
        method_516: (
            arg0: {
                // 789 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 789 obf: bootstrap.filename
                filename: unknown;
                // 789 obf: bootstrap.data
                data: undefined;
                // 789 obf: bootstrap.append
                append: undefined;
                // 789 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 789 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 789 obf: bootstrap.bek.DELETE
    DELETE: {
        id: number;
        name: string;
        method_516: (
            arg0: {
                // 789 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 789 obf: bootstrap.filename
                filename: unknown;
                // 789 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 789 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 789 obf: bootstrap.bek.RESET
    RESET: {
        id: number;
        name: string;
        method_516: (
            arg0: {
                // 789 obf: bootstrap._bkh
                method_444: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 789 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 789 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 789 obf: bootstrap.bek._gyk
    field_1216: {
        id: number;
        name: string;
        method_516: (
            arg0: {
                // 789 obf: bootstrap._dsr
                method_1124: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 789 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 789 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 789 obf: bootstrap.bek.BUSY
    BUSY: { id: number; name: string };
};

// 789 obf: bootstrap.bek.printStacks
DiskCache.printStacks = (): void => {};
// 789 obf: bootstrap.bek._gyj
DiskCache.field_1215 = field_4940 as {
    id: number;
    name: string;
    method_516: (
        arg0: {
            // 789 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 789 obf: bootstrap.bek.WRITE
DiskCache.WRITE = field_4941 as {
    id: number;
    name: string;
    method_516: (
        arg0: {
            // 789 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.data
            data: undefined;
            // 789 obf: bootstrap.append
            append: undefined;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 789 obf: bootstrap.bek.DELETE
DiskCache.DELETE = field_4942 as {
    id: number;
    name: string;
    method_516: (
        arg0: {
            // 789 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.filename
            filename: unknown;
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 789 obf: bootstrap.bek.RESET
DiskCache.RESET = field_4943 as {
    id: number;
    name: string;
    method_516: (
        arg0: {
            // 789 obf: bootstrap._bkh
            method_444: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 789 obf: bootstrap.bek._gyk
DiskCache.field_1216 = field_4945 as {
    id: number;
    name: string;
    method_516: (
        arg0: {
            // 789 obf: bootstrap._dsr
            method_1124: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 789 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 789 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 789 obf: bootstrap.bek.BUSY
DiskCache.BUSY = field_4944 as { id: number; name: string };
