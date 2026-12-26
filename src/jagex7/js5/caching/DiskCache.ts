import { IndexedList } from '../../datastructure/IndexedList';

// 822 obf: bootstrap.bzo

// 822 obf: bootstrap.bzo

// 822 obf: bootstrap.bzo.c
const field_5172 = false;
// 822 obf: bootstrap.bzo.h
const field_5173 = false;
// 822 obf: bootstrap.bzo.t
const field_5174 = false;
// 822 obf: bootstrap.bzo.m
const field_5175 = {
    // 822 obf: bootstrap.bzo.id
    id: 0,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : '',

    // 822 obf: bootstrap.bzo._dqx
    method_330(
        arg0: {
            // 822 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 822 obf: bootstrap.bzo.o
const field_5176 = {
    // 822 obf: bootstrap.bzo.id
    id: 1,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : '',

    // 822 obf: bootstrap.bzo._dqx
    method_330(
        arg0: {
            // 822 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.data
            data: undefined;
            // 822 obf: bootstrap.append
            append: undefined;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 822 obf: bootstrap.bzo.n
const field_5177 = {
    // 822 obf: bootstrap.bzo.id
    id: 2,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : '',

    // 822 obf: bootstrap.bzo._dqx
    method_330(
        arg0: {
            // 822 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 822 obf: bootstrap.bzo.e
const field_5178 = {
    // 822 obf: bootstrap.bzo.id
    id: 3,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : '',

    // 822 obf: bootstrap.bzo._dqx
    method_330(
        arg0: {
            // 822 obf: bootstrap._bkr
            method_33: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_33(arg1.onSuccess, arg1.onError);
    }
};
// 822 obf: bootstrap.bzo.k
const field_5179 = {
    // 822 obf: bootstrap.bzo.id
    id: 4,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : ''
};
// 822 obf: bootstrap.bzo.j
const field_5180 = {
    // 822 obf: bootstrap.bzo.id
    id: 5,
    // 822 obf: bootstrap.bzo.name
    name: false ? {} : '',

    // 822 obf: bootstrap.bzo._dqx
    method_330(
        arg0: {
            // 822 obf: bootstrap._duh
            method_38: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_38(arg1.onSuccess, arg1.onError);
    }
};
// 822 obf: bootstrap.bzo.b
const field_5181: unknown[] = [];

// 822 obf: bootstrap.bzo.q
const method_4548 = () => {
    const var1 = field_5181.pop();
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

// 822 obf: bootstrap.bzo.d
const method_4549 = (
    arg0:
        | {
              requestType: {
                  method_330: (
                      arg0: {
                          method_35: () => unknown;
                          method_37: () => unknown;
                          method_1279: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_1280: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_33: (arg0: unknown, arg1: unknown) => unknown;
                          method_38: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_5181.push(arg0);
};
// 822 obf: bootstrap.bzo.i
const field_5182: unknown[] = [];

// 822 obf: bootstrap.bzo.g
const method_4550 = () => {
    const var1 = field_5182.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 822 obf: bootstrap.bzo.s
const method_4551 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_5182.push(arg0);
};
// 822 obf: bootstrap.bzo.a
const field_5183 = {};

// 822 obf: bootstrap.bzo.r
// 822 obf: bootstrap.bzo
export const DiskCache = ((arg0?: {
    // 822 obf: bootstrap._dug
    method_37: () => void;

    // 822 obf: bootstrap._dud
    method_35: () => string;

    // 822 obf: bootstrap._due
    method_36: () => void;

    // 822 obf: bootstrap._kb
    ready: () => unknown;

    // 822 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 822 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 822 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 822 obf: bootstrap._bkr
    method_33: (arg0: () => void, arg1: unknown) => void;

    // 822 obf: bootstrap._duh
    method_38: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 822 obf: bootstrap._dug
        method_37: () => void;

        // 822 obf: bootstrap._dud
        method_35: () => string;

        // 822 obf: bootstrap._due
        method_36: () => void;

        // 822 obf: bootstrap._kb
        ready: () => unknown;

        // 822 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 822 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 822 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 822 obf: bootstrap._bkr
        method_33: (arg0: () => void, arg1: unknown) => void;

        // 822 obf: bootstrap._duh
        method_38: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7676 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4548() as ReturnType<typeof method_4548> & {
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

    const method_7677 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7679 as ((arg0: typeof var3_2) => void) & typeof method_7679)(var3_2);
        }
    };

    const method_7678 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7679 as ((arg0: typeof var3_2) => void) & typeof method_7679)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7679 = (
        arg0:
            | {
                  // 822 obf: bootstrap.requestType
                  requestType: {
                      method_330: (
                          arg0: {
                              method_35: () => string;
                              method_37: () => void;
                              method_1279: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_1280: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_33: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_38: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_330 === undefined) {
            throw new Error('970 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_330 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4549 as ((arg0_2: typeof arg0) => void) & typeof method_4549)(arg0);
    };

    const method_7680 = (): void => {
        var2 = new IndexedList();
    };

    const method_7681 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 822 obf: bootstrap.filename
                  filename: unknown;
                  // 822 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.method_474() as
                | {
                      // 822 obf: bootstrap.filename
                      filename: unknown;
                      // 822 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.method_475() as
                | {
                      // 822 obf: bootstrap.filename
                      filename: unknown;
                      // 822 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4551 as ((arg0: typeof var1) => void) & typeof method_4551)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4550() as
                | {
                      // 822 obf: bootstrap.filename
                      filename: unknown;
                      // 822 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_914(var1);
        }
    };

    const method_7682 = (arg0: unknown) => {
        for (let var1 = var2.method_474(); var1 !== undefined; var1 = var2.method_475()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('971 ');
    }
    var1 = arg0;
    var1.method_36 = method_7677;
    method_7680();

    const var7 = {
        // 822 obf: bootstrap.bzo._dud
        method_35(): string {
            return var6;
        },

        // 822 obf: bootstrap.bzo._dug
        method_37(): void {
            var1.method_37();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_35();
        },

        method_1279: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 822 obf: bootstrap.bzo.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_5179;
            }
            return method_7682(arg0);
        },

        // 822 obf: bootstrap.bzo._hcn
        method_1280(arg0: unknown, arg1: unknown): boolean {
            if (method_7682(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 822 obf: bootstrap.bzo.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7682(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7676(field_5176, arg0, arg3, arg4) as ReturnType<typeof method_7676> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7681(arg0, field_5176);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7683(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7683(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 822 obf: bootstrap.bzo.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7682(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7676(field_5175, arg0, arg1, arg2);
                return;
            }
            method_7681(arg0, field_5175);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7683(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7683(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 822 obf: bootstrap.bzo.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7682(arg0) !== undefined) {
                method_7676(field_5177, arg0, arg1, arg2);
                return;
            }
            method_7681(arg0, field_5177);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7683(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7683(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 822 obf: bootstrap.bzo._bkr
        method_33(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4548() as ReturnType<typeof method_4548> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_330: (
                            arg0: {
                                // 822 obf: bootstrap._bkr
                                method_33: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 822 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 822 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_5178;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7676(field_5178, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_33((): void => {
                method_7680();
                var5 = false;
                var4 = false;
                method_7677();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 822 obf: bootstrap.bzo._duh
        method_38(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7676(field_5180, undefined, arg0, arg1);
                return;
            }
            var1.method_38(arg0, arg1);
        }
    } as {
        // 822 obf: bootstrap.bzo._dud
        method_35: () => string;

        // 822 obf: bootstrap.bzo._dug
        method_37: () => void;

        // 822 obf: bootstrap.bzo._hcl
        method_1279: () => unknown;

        // 822 obf: bootstrap.bzo._kb
        ready: () => unknown;

        // 822 obf: bootstrap.bzo.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 822 obf: bootstrap.bzo._hcn
        method_1280: (arg0: unknown, arg1: unknown) => boolean;

        // 822 obf: bootstrap.bzo.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 822 obf: bootstrap.bzo.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 822 obf: bootstrap.bzo.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 822 obf: bootstrap.bzo._bkr
        method_33: (arg0: () => void, arg1: unknown) => undefined;

        // 822 obf: bootstrap.bzo._duh
        method_38: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7683 = (arg0: unknown): void => {
        method_7681(arg0, undefined);
        method_7678(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_37: () => void;
    method_35: () => unknown;
    method_36: () => void;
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
    method_33: (arg0: () => void, arg1: unknown) => void;
    method_38: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_35: () => string;
    method_37: () => void;
    method_1279: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_1280: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_33: (arg0: () => void, arg1: unknown) => undefined;
    method_38: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 822 obf: bootstrap.bzo.printStacks
    printStacks: () => void;
    // 822 obf: bootstrap.bzo._hco
    field_1289: {
        id: number;
        name: string;
        method_330: (
            arg0: {
                // 822 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 822 obf: bootstrap.filename
                filename: unknown;
                // 822 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 822 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 822 obf: bootstrap.bzo.WRITE
    WRITE: {
        id: number;
        name: string;
        method_330: (
            arg0: {
                // 822 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 822 obf: bootstrap.filename
                filename: unknown;
                // 822 obf: bootstrap.data
                data: undefined;
                // 822 obf: bootstrap.append
                append: undefined;
                // 822 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 822 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 822 obf: bootstrap.bzo.DELETE
    DELETE: {
        id: number;
        name: string;
        method_330: (
            arg0: {
                // 822 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 822 obf: bootstrap.filename
                filename: unknown;
                // 822 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 822 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 822 obf: bootstrap.bzo.RESET
    RESET: {
        id: number;
        name: string;
        method_330: (
            arg0: {
                // 822 obf: bootstrap._bkr
                method_33: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 822 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 822 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 822 obf: bootstrap.bzo._hcp
    field_1290: {
        id: number;
        name: string;
        method_330: (
            arg0: {
                // 822 obf: bootstrap._duh
                method_38: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 822 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 822 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 822 obf: bootstrap.bzo.BUSY
    BUSY: { id: number; name: string };
};

// 822 obf: bootstrap.bzo.printStacks
DiskCache.printStacks = (): void => {};
// 822 obf: bootstrap.bzo._hco
DiskCache.field_1289 = field_5175 as {
    id: number;
    name: string;
    method_330: (
        arg0: {
            // 822 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 822 obf: bootstrap.bzo.WRITE
DiskCache.WRITE = field_5176 as {
    id: number;
    name: string;
    method_330: (
        arg0: {
            // 822 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.data
            data: undefined;
            // 822 obf: bootstrap.append
            append: undefined;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 822 obf: bootstrap.bzo.DELETE
DiskCache.DELETE = field_5177 as {
    id: number;
    name: string;
    method_330: (
        arg0: {
            // 822 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.filename
            filename: unknown;
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 822 obf: bootstrap.bzo.RESET
DiskCache.RESET = field_5178 as {
    id: number;
    name: string;
    method_330: (
        arg0: {
            // 822 obf: bootstrap._bkr
            method_33: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 822 obf: bootstrap.bzo._hcp
DiskCache.field_1290 = field_5180 as {
    id: number;
    name: string;
    method_330: (
        arg0: {
            // 822 obf: bootstrap._duh
            method_38: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 822 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 822 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 822 obf: bootstrap.bzo.BUSY
DiskCache.BUSY = field_5179 as { id: number; name: string };
