import { IndexedList } from '../../datastructure/IndexedList';

// 855 obf: bootstrap.wj

// 855 obf: bootstrap.wj

// 855 obf: bootstrap.wj.c
const field_5403 = false;
// 855 obf: bootstrap.wj.h
const field_5404 = false;
// 855 obf: bootstrap.wj.t
const field_5405 = false;
// 855 obf: bootstrap.wj.r
const field_5406 = {
    // 855 obf: bootstrap.wj.id
    id: 0,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : '',

    // 855 obf: bootstrap.wj._dnx
    method_442(
        arg0: {
            // 855 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 855 obf: bootstrap.wj.m
const field_5407 = {
    // 855 obf: bootstrap.wj.id
    id: 1,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : '',

    // 855 obf: bootstrap.wj._dnx
    method_442(
        arg0: {
            // 855 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.data
            data: undefined;
            // 855 obf: bootstrap.append
            append: undefined;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 855 obf: bootstrap.wj.k
const field_5408 = {
    // 855 obf: bootstrap.wj.id
    id: 2,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : '',

    // 855 obf: bootstrap.wj._dnx
    method_442(
        arg0: {
            // 855 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 855 obf: bootstrap.wj.e
const field_5409 = {
    // 855 obf: bootstrap.wj.id
    id: 3,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : '',

    // 855 obf: bootstrap.wj._dnx
    method_442(
        arg0: {
            // 855 obf: bootstrap._bel
            method_380: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_380(arg1.onSuccess, arg1.onError);
    }
};
// 855 obf: bootstrap.wj.j
const field_5410 = {
    // 855 obf: bootstrap.wj.id
    id: 4,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : ''
};
// 855 obf: bootstrap.wj.q
const field_5411 = {
    // 855 obf: bootstrap.wj.id
    id: 5,
    // 855 obf: bootstrap.wj.name
    name: false ? {} : '',

    // 855 obf: bootstrap.wj._dnx
    method_442(
        arg0: {
            // 855 obf: bootstrap._drn
            method_1545: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_1545(arg1.onSuccess, arg1.onError);
    }
};
// 855 obf: bootstrap.wj.b
const field_5412: unknown[] = [];

// 855 obf: bootstrap.wj.n
const method_4591 = () => {
    const var1 = field_5412.pop();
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

// 855 obf: bootstrap.wj.d
const method_4592 = (
    arg0:
        | {
              requestType: {
                  method_442: (
                      arg0: {
                          method_1542: () => unknown;
                          method_1544: () => unknown;
                          method_1587: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_1588: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_380: (arg0: unknown, arg1: unknown) => unknown;
                          method_1545: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_5412.push(arg0);
};
// 855 obf: bootstrap.wj.i
const field_5413: unknown[] = [];

// 855 obf: bootstrap.wj.g
const method_4593 = () => {
    const var1 = field_5413.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 855 obf: bootstrap.wj.s
const method_4594 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_5413.push(arg0);
};
// 855 obf: bootstrap.wj.a
const field_5414 = {};

// 855 obf: bootstrap.wj.o
// 855 obf: bootstrap.wj
export const DiskCache = ((arg0?: {
    // 855 obf: bootstrap._drm
    method_1544: () => void;

    // 855 obf: bootstrap._dri
    method_1542: () => string;

    // 855 obf: bootstrap._drk
    method_1543: () => void;

    // 855 obf: bootstrap._jw
    ready: () => unknown;

    // 855 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 855 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 855 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 855 obf: bootstrap._bel
    method_380: (arg0: () => void, arg1: unknown) => void;

    // 855 obf: bootstrap._drn
    method_1545: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 855 obf: bootstrap._drm
        method_1544: () => void;

        // 855 obf: bootstrap._dri
        method_1542: () => string;

        // 855 obf: bootstrap._drk
        method_1543: () => void;

        // 855 obf: bootstrap._jw
        ready: () => unknown;

        // 855 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 855 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 855 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 855 obf: bootstrap._bel
        method_380: (arg0: () => void, arg1: unknown) => void;

        // 855 obf: bootstrap._drn
        method_1545: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7747 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4591() as ReturnType<typeof method_4591> & {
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

    const method_7748 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7750 as ((arg0: typeof var3_2) => void) & typeof method_7750)(var3_2);
        }
    };

    const method_7749 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7750 as ((arg0: typeof var3_2) => void) & typeof method_7750)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7750 = (
        arg0:
            | {
                  // 855 obf: bootstrap.requestType
                  requestType: {
                      method_442: (
                          arg0: {
                              method_1542: () => string;
                              method_1544: () => void;
                              method_1587: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_1588: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_380: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_1545: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_442 === undefined) {
            throw new Error('1024 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_442 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4592 as ((arg0_2: typeof arg0) => void) & typeof method_4592)(arg0);
    };

    const method_7751 = (): void => {
        var2 = new IndexedList();
    };

    const method_7752 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 855 obf: bootstrap.filename
                  filename: unknown;
                  // 855 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.getFirst() as
                | {
                      // 855 obf: bootstrap.filename
                      filename: unknown;
                      // 855 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.getNext() as
                | {
                      // 855 obf: bootstrap.filename
                      filename: unknown;
                      // 855 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4594 as ((arg0: typeof var1) => void) & typeof method_4594)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4593() as
                | {
                      // 855 obf: bootstrap.filename
                      filename: unknown;
                      // 855 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_872(var1);
        }
    };

    const method_7753 = (arg0: unknown) => {
        for (let var1 = var2.getFirst(); var1 !== undefined; var1 = var2.getNext()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('1025 ');
    }
    var1 = arg0;
    var1.method_1543 = method_7748;
    method_7751();

    const var7 = {
        // 855 obf: bootstrap.wj._dri
        method_1542(): string {
            return var6;
        },

        // 855 obf: bootstrap.wj._drm
        method_1544(): void {
            var1.method_1544();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_1542();
        },

        method_1587: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 855 obf: bootstrap.wj.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_5410;
            }
            return method_7753(arg0);
        },

        // 855 obf: bootstrap.wj._hcy
        method_1588(arg0: unknown, arg1: unknown): boolean {
            if (method_7753(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 855 obf: bootstrap.wj.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7753(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7747(field_5407, arg0, arg3, arg4) as ReturnType<typeof method_7747> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7752(arg0, field_5407);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7754(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7754(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 855 obf: bootstrap.wj.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7753(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7747(field_5406, arg0, arg1, arg2);
                return;
            }
            method_7752(arg0, field_5406);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7754(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7754(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 855 obf: bootstrap.wj.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7753(arg0) !== undefined) {
                method_7747(field_5408, arg0, arg1, arg2);
                return;
            }
            method_7752(arg0, field_5408);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7754(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7754(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 855 obf: bootstrap.wj._bel
        method_380(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4591() as ReturnType<typeof method_4591> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_442: (
                            arg0: {
                                // 855 obf: bootstrap._bel
                                method_380: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 855 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 855 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_5409;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7747(field_5409, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_380((): void => {
                method_7751();
                var5 = false;
                var4 = false;
                method_7748();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 855 obf: bootstrap.wj._drn
        method_1545(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7747(field_5411, undefined, arg0, arg1);
                return;
            }
            var1.method_1545(arg0, arg1);
        }
    } as {
        // 855 obf: bootstrap.wj._dri
        method_1542: () => string;

        // 855 obf: bootstrap.wj._drm
        method_1544: () => void;

        // 855 obf: bootstrap.wj._hcx
        method_1587: () => unknown;

        // 855 obf: bootstrap.wj._jw
        ready: () => unknown;

        // 855 obf: bootstrap.wj.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 855 obf: bootstrap.wj._hcy
        method_1588: (arg0: unknown, arg1: unknown) => boolean;

        // 855 obf: bootstrap.wj.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 855 obf: bootstrap.wj.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 855 obf: bootstrap.wj.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 855 obf: bootstrap.wj._bel
        method_380: (arg0: () => void, arg1: unknown) => undefined;

        // 855 obf: bootstrap.wj._drn
        method_1545: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7754 = (arg0: unknown): void => {
        method_7752(arg0, undefined);
        method_7749(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_1544: () => void;
    method_1542: () => unknown;
    method_1543: () => void;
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
    method_380: (arg0: () => void, arg1: unknown) => void;
    method_1545: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_1542: () => string;
    method_1544: () => void;
    method_1587: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_1588: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_380: (arg0: () => void, arg1: unknown) => undefined;
    method_1545: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 855 obf: bootstrap.wj.printStacks
    printStacks: () => void;
    // 855 obf: bootstrap.wj._hda
    field_1819: {
        id: number;
        name: string;
        method_442: (
            arg0: {
                // 855 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 855 obf: bootstrap.filename
                filename: unknown;
                // 855 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 855 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 855 obf: bootstrap.wj.WRITE
    WRITE: {
        id: number;
        name: string;
        method_442: (
            arg0: {
                // 855 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 855 obf: bootstrap.filename
                filename: unknown;
                // 855 obf: bootstrap.data
                data: undefined;
                // 855 obf: bootstrap.append
                append: undefined;
                // 855 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 855 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 855 obf: bootstrap.wj.DELETE
    DELETE: {
        id: number;
        name: string;
        method_442: (
            arg0: {
                // 855 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 855 obf: bootstrap.filename
                filename: unknown;
                // 855 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 855 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 855 obf: bootstrap.wj.RESET
    RESET: {
        id: number;
        name: string;
        method_442: (
            arg0: {
                // 855 obf: bootstrap._bel
                method_380: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 855 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 855 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 855 obf: bootstrap.wj._hdb
    field_1820: {
        id: number;
        name: string;
        method_442: (
            arg0: {
                // 855 obf: bootstrap._drn
                method_1545: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 855 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 855 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 855 obf: bootstrap.wj.BUSY
    BUSY: { id: number; name: string };
};

// 855 obf: bootstrap.wj.printStacks
DiskCache.printStacks = (): void => {};
// 855 obf: bootstrap.wj._hda
DiskCache.field_1819 = field_5406 as {
    id: number;
    name: string;
    method_442: (
        arg0: {
            // 855 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 855 obf: bootstrap.wj.WRITE
DiskCache.WRITE = field_5407 as {
    id: number;
    name: string;
    method_442: (
        arg0: {
            // 855 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.data
            data: undefined;
            // 855 obf: bootstrap.append
            append: undefined;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 855 obf: bootstrap.wj.DELETE
DiskCache.DELETE = field_5408 as {
    id: number;
    name: string;
    method_442: (
        arg0: {
            // 855 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.filename
            filename: unknown;
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 855 obf: bootstrap.wj.RESET
DiskCache.RESET = field_5409 as {
    id: number;
    name: string;
    method_442: (
        arg0: {
            // 855 obf: bootstrap._bel
            method_380: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 855 obf: bootstrap.wj._hdb
DiskCache.field_1820 = field_5411 as {
    id: number;
    name: string;
    method_442: (
        arg0: {
            // 855 obf: bootstrap._drn
            method_1545: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 855 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 855 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 855 obf: bootstrap.wj.BUSY
DiskCache.BUSY = field_5410 as { id: number; name: string };
