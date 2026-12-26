import { IndexedList } from '../../datastructure/IndexedList';

// 858 obf: bootstrap.bfq

// 858 obf: bootstrap.bfq

// 858 obf: bootstrap.bfq.c
const field_3199 = false;
// 858 obf: bootstrap.bfq.h
const field_3200 = false;
// 858 obf: bootstrap.bfq.t
const field_3201 = false;
// 858 obf: bootstrap.bfq.n
const field_3202 = {
    // 858 obf: bootstrap.bfq.id
    id: 0,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : '',

    // 858 obf: bootstrap.bfq._dou
    perform(
        arg0: {
            // 858 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 858 obf: bootstrap.bfq.o
const field_3203 = {
    // 858 obf: bootstrap.bfq.id
    id: 1,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : '',

    // 858 obf: bootstrap.bfq._dou
    perform(
        arg0: {
            // 858 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.data
            data: undefined;
            // 858 obf: bootstrap.append
            append: undefined;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 858 obf: bootstrap.bfq.m
const field_3204 = {
    // 858 obf: bootstrap.bfq.id
    id: 2,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : '',

    // 858 obf: bootstrap.bfq._dou
    perform(
        arg0: {
            // 858 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 858 obf: bootstrap.bfq.e
const field_3205 = {
    // 858 obf: bootstrap.bfq.id
    id: 3,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : '',

    // 858 obf: bootstrap.bfq._dou
    perform(
        arg0: {
            // 858 obf: bootstrap._bff
            reset: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.reset(arg1.onSuccess, arg1.onError);
    }
};
// 858 obf: bootstrap.bfq.j
const field_3206 = {
    // 858 obf: bootstrap.bfq.id
    id: 4,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : ''
};
// 858 obf: bootstrap.bfq.k
const field_3207 = {
    // 858 obf: bootstrap.bfq.id
    id: 5,
    // 858 obf: bootstrap.bfq.name
    name: false ? {} : '',

    // 858 obf: bootstrap.bfq._dou
    perform(
        arg0: {
            // 858 obf: bootstrap._dsc
            listFiles: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.listFiles(arg1.onSuccess, arg1.onError);
    }
};
// 858 obf: bootstrap.bfq.b
const field_3208: unknown[] = [];

// 858 obf: bootstrap.bfq.q
const method_3210 = () => {
    const var1 = field_3208.pop();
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

// 858 obf: bootstrap.bfq.d
const method_3211 = (
    arg0:
        | {
              requestType: {
                  perform: (
                      arg0: {
                          method_709: () => unknown;
                          method_876: () => unknown;
                          method_878: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_879: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          reset: (arg0: unknown, arg1: unknown) => unknown;
                          listFiles: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_3208.push(arg0);
};
// 858 obf: bootstrap.bfq.i
const field_3209: unknown[] = [];

// 858 obf: bootstrap.bfq.g
const method_3212 = () => {
    const var1 = field_3209.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 858 obf: bootstrap.bfq.s
const method_3213 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_3209.push(arg0);
};
// 858 obf: bootstrap.bfq.a
const field_3210 = {};

// 858 obf: bootstrap.bfq.r
// 858 obf: bootstrap.bfq
export const DiskCache = ((arg0?: {
    // 858 obf: bootstrap._dsb
    method_876: () => void;

    // 858 obf: bootstrap._dry
    method_709: () => string;

    // 858 obf: bootstrap._drz
    method_877: () => void;

    // 858 obf: bootstrap._jn
    ready: () => unknown;

    // 858 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 858 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 858 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 858 obf: bootstrap._bff
    reset: (arg0: () => void, arg1: unknown) => void;

    // 858 obf: bootstrap._dsc
    listFiles: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 858 obf: bootstrap._dsb
        method_876: () => void;

        // 858 obf: bootstrap._dry
        method_709: () => string;

        // 858 obf: bootstrap._drz
        method_877: () => void;

        // 858 obf: bootstrap._jn
        ready: () => unknown;

        // 858 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 858 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 858 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 858 obf: bootstrap._bff
        reset: (arg0: () => void, arg1: unknown) => void;

        // 858 obf: bootstrap._dsc
        listFiles: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_6435 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_3210() as ReturnType<typeof method_3210> & {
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

    const method_6436 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_6438 as ((arg0: typeof var3_2) => void) & typeof method_6438)(var3_2);
        }
    };

    const method_6437 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_6438 as ((arg0: typeof var3_2) => void) & typeof method_6438)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_6438 = (
        arg0:
            | {
                  // 858 obf: bootstrap.requestType
                  requestType: {
                      perform: (
                          arg0: {
                              method_709: () => string;
                              method_876: () => void;
                              method_878: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_879: (arg0: unknown, arg1: unknown) => boolean;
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
                              reset: (arg0: () => unknown, arg1: unknown) => undefined;
                              listFiles: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.perform === undefined) {
            throw new Error('1097 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.perform as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_3211 as ((arg0_2: typeof arg0) => void) & typeof method_3211)(arg0);
    };

    const method_6439 = (): void => {
        var2 = new IndexedList();
    };

    const method_6440 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 858 obf: bootstrap.filename
                  filename: unknown;
                  // 858 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.getFirst() as
                | {
                      // 858 obf: bootstrap.filename
                      filename: unknown;
                      // 858 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.getNext() as
                | {
                      // 858 obf: bootstrap.filename
                      filename: unknown;
                      // 858 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_3213 as ((arg0: typeof var1) => void) & typeof method_3213)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_3212() as
                | {
                      // 858 obf: bootstrap.filename
                      filename: unknown;
                      // 858 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_499(var1);
        }
    };

    const method_6441 = (arg0: unknown) => {
        for (let var1 = var2.getFirst(); var1 !== undefined; var1 = var2.getNext()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('1098 ');
    }
    var1 = arg0;
    var1.method_877 = method_6436;
    method_6439();

    const var7 = {
        // 858 obf: bootstrap.bfq._dry
        method_709(): string {
            return var6;
        },

        // 858 obf: bootstrap.bfq._dsb
        method_876(): void {
            var1.method_876();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_709();
        },

        method_878: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 858 obf: bootstrap.bfq.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_3206;
            }
            return method_6441(arg0);
        },

        // 858 obf: bootstrap.bfq._hbs
        method_879(arg0: unknown, arg1: unknown): boolean {
            if (method_6441(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 858 obf: bootstrap.bfq.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_6441(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_6435(field_3203, arg0, arg3, arg4) as ReturnType<typeof method_6435> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_6440(arg0, field_3203);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_6442(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_6442(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 858 obf: bootstrap.bfq.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_6441(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_6435(field_3202, arg0, arg1, arg2);
                return;
            }
            method_6440(arg0, field_3202);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_6442(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_6442(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 858 obf: bootstrap.bfq.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_6441(arg0) !== undefined) {
                method_6435(field_3204, arg0, arg1, arg2);
                return;
            }
            method_6440(arg0, field_3204);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_6442(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_6442(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 858 obf: bootstrap.bfq._bff
        reset(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_3210() as ReturnType<typeof method_3210> & {
                    requestType: {
                        id: number;
                        name: {};
                        perform: (
                            arg0: {
                                // 858 obf: bootstrap._bff
                                reset: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 858 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 858 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_3205;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_6435(field_3205, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.reset((): void => {
                method_6439();
                var5 = false;
                var4 = false;
                method_6436();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 858 obf: bootstrap.bfq._dsc
        listFiles(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_6435(field_3207, undefined, arg0, arg1);
                return;
            }
            var1.listFiles(arg0, arg1);
        }
    } as {
        // 858 obf: bootstrap.bfq._dry
        method_709: () => string;

        // 858 obf: bootstrap.bfq._dsb
        method_876: () => void;

        // 858 obf: bootstrap.bfq._hbq
        method_878: () => unknown;

        // 858 obf: bootstrap.bfq._jn
        ready: () => unknown;

        // 858 obf: bootstrap.bfq.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 858 obf: bootstrap.bfq._hbs
        method_879: (arg0: unknown, arg1: unknown) => boolean;

        // 858 obf: bootstrap.bfq.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 858 obf: bootstrap.bfq.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 858 obf: bootstrap.bfq.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 858 obf: bootstrap.bfq._bff
        reset: (arg0: () => void, arg1: unknown) => undefined;

        // 858 obf: bootstrap.bfq._dsc
        listFiles: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_6442 = (arg0: unknown): void => {
        method_6440(arg0, undefined);
        method_6437(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_876: () => void;
    method_709: () => unknown;
    method_877: () => void;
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
    reset: (arg0: () => void, arg1: unknown) => void;
    listFiles: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_709: () => string;
    method_876: () => void;
    method_878: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_879: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    reset: (arg0: () => void, arg1: unknown) => undefined;
    listFiles: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 858 obf: bootstrap.bfq.printStacks
    printStacks: () => void;
    // 858 obf: bootstrap.bfq._hbu
    field_917: {
        id: number;
        name: string;
        perform: (
            arg0: {
                // 858 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 858 obf: bootstrap.filename
                filename: unknown;
                // 858 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 858 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 858 obf: bootstrap.bfq.WRITE
    WRITE: {
        id: number;
        name: string;
        perform: (
            arg0: {
                // 858 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 858 obf: bootstrap.filename
                filename: unknown;
                // 858 obf: bootstrap.data
                data: undefined;
                // 858 obf: bootstrap.append
                append: undefined;
                // 858 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 858 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 858 obf: bootstrap.bfq.DELETE
    DELETE: {
        id: number;
        name: string;
        perform: (
            arg0: {
                // 858 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 858 obf: bootstrap.filename
                filename: unknown;
                // 858 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 858 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 858 obf: bootstrap.bfq.RESET
    RESET: {
        id: number;
        name: string;
        perform: (
            arg0: {
                // 858 obf: bootstrap._bff
                reset: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 858 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 858 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 858 obf: bootstrap.bfq._hbw
    field_918: {
        id: number;
        name: string;
        perform: (
            arg0: {
                // 858 obf: bootstrap._dsc
                listFiles: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 858 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 858 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 858 obf: bootstrap.bfq.BUSY
    BUSY: { id: number; name: string };
};

// 858 obf: bootstrap.bfq.printStacks
DiskCache.printStacks = (): void => {};
// 858 obf: bootstrap.bfq._hbu
DiskCache.field_917 = field_3202 as {
    id: number;
    name: string;
    perform: (
        arg0: {
            // 858 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 858 obf: bootstrap.bfq.WRITE
DiskCache.WRITE = field_3203 as {
    id: number;
    name: string;
    perform: (
        arg0: {
            // 858 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.data
            data: undefined;
            // 858 obf: bootstrap.append
            append: undefined;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 858 obf: bootstrap.bfq.DELETE
DiskCache.DELETE = field_3204 as {
    id: number;
    name: string;
    perform: (
        arg0: {
            // 858 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.filename
            filename: unknown;
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 858 obf: bootstrap.bfq.RESET
DiskCache.RESET = field_3205 as {
    id: number;
    name: string;
    perform: (
        arg0: {
            // 858 obf: bootstrap._bff
            reset: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 858 obf: bootstrap.bfq._hbw
DiskCache.field_918 = field_3207 as {
    id: number;
    name: string;
    perform: (
        arg0: {
            // 858 obf: bootstrap._dsc
            listFiles: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 858 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 858 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 858 obf: bootstrap.bfq.BUSY
DiskCache.BUSY = field_3206 as { id: number; name: string };
