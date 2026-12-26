import { IndexedList } from '../../datastructure/IndexedList';

// 831 obf: bootstrap.bvh

// 831 obf: bootstrap.bvh

// 831 obf: bootstrap.bvh.c
const field_5148 = false;
// 831 obf: bootstrap.bvh.h
const field_5149 = false;
// 831 obf: bootstrap.bvh.t
const field_5150 = false;
// 831 obf: bootstrap.bvh.q
const field_5151 = {
    // 831 obf: bootstrap.bvh.id
    id: 0,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : '',

    // 831 obf: bootstrap.bvh._dqv
    method_481(
        arg0: {
            // 831 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 831 obf: bootstrap.bvh.n
const field_5152 = {
    // 831 obf: bootstrap.bvh.id
    id: 1,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : '',

    // 831 obf: bootstrap.bvh._dqv
    method_481(
        arg0: {
            // 831 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.data
            data: undefined;
            // 831 obf: bootstrap.append
            append: undefined;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 831 obf: bootstrap.bvh.k
const field_5153 = {
    // 831 obf: bootstrap.bvh.id
    id: 2,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : '',

    // 831 obf: bootstrap.bvh._dqv
    method_481(
        arg0: {
            // 831 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 831 obf: bootstrap.bvh.e
const field_5154 = {
    // 831 obf: bootstrap.bvh.id
    id: 3,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : '',

    // 831 obf: bootstrap.bvh._dqv
    method_481(
        arg0: {
            // 831 obf: bootstrap._bfn
            method_154: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_154(arg1.onSuccess, arg1.onError);
    }
};
// 831 obf: bootstrap.bvh.j
const field_5155 = {
    // 831 obf: bootstrap.bvh.id
    id: 4,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : ''
};
// 831 obf: bootstrap.bvh.m
const field_5156 = {
    // 831 obf: bootstrap.bvh.id
    id: 5,
    // 831 obf: bootstrap.bvh.name
    name: false ? {} : '',

    // 831 obf: bootstrap.bvh._dqv
    method_481(
        arg0: {
            // 831 obf: bootstrap._duj
            method_1145: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_1145(arg1.onSuccess, arg1.onError);
    }
};
// 831 obf: bootstrap.bvh.b
const field_5157: unknown[] = [];

// 831 obf: bootstrap.bvh.o
const method_4467 = () => {
    const var1 = field_5157.pop();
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

// 831 obf: bootstrap.bvh.d
const method_4468 = (
    arg0:
        | {
              requestType: {
                  method_481: (
                      arg0: {
                          method_1147: () => unknown;
                          method_1146: () => unknown;
                          method_1149: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_1150: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_154: (arg0: unknown, arg1: unknown) => unknown;
                          method_1145: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_5157.push(arg0);
};
// 831 obf: bootstrap.bvh.i
const field_5158: unknown[] = [];

// 831 obf: bootstrap.bvh.g
const method_4469 = () => {
    const var1 = field_5158.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 831 obf: bootstrap.bvh.s
const method_4470 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_5158.push(arg0);
};
// 831 obf: bootstrap.bvh.a
const field_5159 = {};

// 831 obf: bootstrap.bvh.r
// 831 obf: bootstrap.bvh
export const DiskCache = ((arg0?: {
    // 831 obf: bootstrap._dui
    method_1146: () => void;

    // 831 obf: bootstrap._duf
    method_1147: () => string;

    // 831 obf: bootstrap._duh
    method_1148: () => void;

    // 831 obf: bootstrap._kb
    ready: () => unknown;

    // 831 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 831 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 831 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 831 obf: bootstrap._bfn
    method_154: (arg0: () => void, arg1: unknown) => void;

    // 831 obf: bootstrap._duj
    method_1145: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 831 obf: bootstrap._dui
        method_1146: () => void;

        // 831 obf: bootstrap._duf
        method_1147: () => string;

        // 831 obf: bootstrap._duh
        method_1148: () => void;

        // 831 obf: bootstrap._kb
        ready: () => unknown;

        // 831 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 831 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 831 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 831 obf: bootstrap._bfn
        method_154: (arg0: () => void, arg1: unknown) => void;

        // 831 obf: bootstrap._duj
        method_1145: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7633 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4467() as ReturnType<typeof method_4467> & {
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

    const method_7634 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7636 as ((arg0: typeof var3_2) => void) & typeof method_7636)(var3_2);
        }
    };

    const method_7635 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7636 as ((arg0: typeof var3_2) => void) & typeof method_7636)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7636 = (
        arg0:
            | {
                  // 831 obf: bootstrap.requestType
                  requestType: {
                      method_481: (
                          arg0: {
                              method_1147: () => string;
                              method_1146: () => void;
                              method_1149: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_1150: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_154: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_1145: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_481 === undefined) {
            throw new Error('233 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_481 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4468 as ((arg0_2: typeof arg0) => void) & typeof method_4468)(arg0);
    };

    const method_7637 = (): void => {
        var2 = new IndexedList();
    };

    const method_7638 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 831 obf: bootstrap.filename
                  filename: unknown;
                  // 831 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.getFirst() as
                | {
                      // 831 obf: bootstrap.filename
                      filename: unknown;
                      // 831 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.getNext() as
                | {
                      // 831 obf: bootstrap.filename
                      filename: unknown;
                      // 831 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4470 as ((arg0: typeof var1) => void) & typeof method_4470)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4469() as
                | {
                      // 831 obf: bootstrap.filename
                      filename: unknown;
                      // 831 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_979(var1);
        }
    };

    const method_7639 = (arg0: unknown) => {
        for (let var1 = var2.getFirst(); var1 !== undefined; var1 = var2.getNext()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('234 ');
    }
    var1 = arg0;
    var1.method_1148 = method_7634;
    method_7637();

    const var7 = {
        // 831 obf: bootstrap.bvh._duf
        method_1147(): string {
            return var6;
        },

        // 831 obf: bootstrap.bvh._dui
        method_1146(): void {
            var1.method_1146();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_1147();
        },

        method_1149: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 831 obf: bootstrap.bvh.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_5155;
            }
            return method_7639(arg0);
        },

        // 831 obf: bootstrap.bvh._heq
        method_1150(arg0: unknown, arg1: unknown): boolean {
            if (method_7639(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 831 obf: bootstrap.bvh.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7639(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7633(field_5152, arg0, arg3, arg4) as ReturnType<typeof method_7633> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7638(arg0, field_5152);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7640(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7640(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 831 obf: bootstrap.bvh.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7639(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7633(field_5151, arg0, arg1, arg2);
                return;
            }
            method_7638(arg0, field_5151);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7640(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7640(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 831 obf: bootstrap.bvh.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7639(arg0) !== undefined) {
                method_7633(field_5153, arg0, arg1, arg2);
                return;
            }
            method_7638(arg0, field_5153);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7640(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7640(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 831 obf: bootstrap.bvh._bfn
        method_154(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4467() as ReturnType<typeof method_4467> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_481: (
                            arg0: {
                                // 831 obf: bootstrap._bfn
                                method_154: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 831 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 831 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_5154;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7633(field_5154, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_154((): void => {
                method_7637();
                var5 = false;
                var4 = false;
                method_7634();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 831 obf: bootstrap.bvh._duj
        method_1145(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7633(field_5156, undefined, arg0, arg1);
                return;
            }
            var1.method_1145(arg0, arg1);
        }
    } as {
        // 831 obf: bootstrap.bvh._duf
        method_1147: () => string;

        // 831 obf: bootstrap.bvh._dui
        method_1146: () => void;

        // 831 obf: bootstrap.bvh._hep
        method_1149: () => unknown;

        // 831 obf: bootstrap.bvh._kb
        ready: () => unknown;

        // 831 obf: bootstrap.bvh.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 831 obf: bootstrap.bvh._heq
        method_1150: (arg0: unknown, arg1: unknown) => boolean;

        // 831 obf: bootstrap.bvh.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 831 obf: bootstrap.bvh.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 831 obf: bootstrap.bvh.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 831 obf: bootstrap.bvh._bfn
        method_154: (arg0: () => void, arg1: unknown) => undefined;

        // 831 obf: bootstrap.bvh._duj
        method_1145: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7640 = (arg0: unknown): void => {
        method_7638(arg0, undefined);
        method_7635(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_1146: () => void;
    method_1147: () => unknown;
    method_1148: () => void;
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
    method_154: (arg0: () => void, arg1: unknown) => void;
    method_1145: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_1147: () => string;
    method_1146: () => void;
    method_1149: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_1150: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_154: (arg0: () => void, arg1: unknown) => undefined;
    method_1145: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 831 obf: bootstrap.bvh.printStacks
    printStacks: () => void;
    // 831 obf: bootstrap.bvh._her
    field_1548: {
        id: number;
        name: string;
        method_481: (
            arg0: {
                // 831 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 831 obf: bootstrap.filename
                filename: unknown;
                // 831 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 831 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 831 obf: bootstrap.bvh.WRITE
    WRITE: {
        id: number;
        name: string;
        method_481: (
            arg0: {
                // 831 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 831 obf: bootstrap.filename
                filename: unknown;
                // 831 obf: bootstrap.data
                data: undefined;
                // 831 obf: bootstrap.append
                append: undefined;
                // 831 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 831 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 831 obf: bootstrap.bvh.DELETE
    DELETE: {
        id: number;
        name: string;
        method_481: (
            arg0: {
                // 831 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 831 obf: bootstrap.filename
                filename: unknown;
                // 831 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 831 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 831 obf: bootstrap.bvh.RESET
    RESET: {
        id: number;
        name: string;
        method_481: (
            arg0: {
                // 831 obf: bootstrap._bfn
                method_154: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 831 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 831 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 831 obf: bootstrap.bvh._hes
    field_1549: {
        id: number;
        name: string;
        method_481: (
            arg0: {
                // 831 obf: bootstrap._duj
                method_1145: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 831 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 831 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 831 obf: bootstrap.bvh.BUSY
    BUSY: { id: number; name: string };
};

// 831 obf: bootstrap.bvh.printStacks
DiskCache.printStacks = (): void => {};
// 831 obf: bootstrap.bvh._her
DiskCache.field_1548 = field_5151 as {
    id: number;
    name: string;
    method_481: (
        arg0: {
            // 831 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 831 obf: bootstrap.bvh.WRITE
DiskCache.WRITE = field_5152 as {
    id: number;
    name: string;
    method_481: (
        arg0: {
            // 831 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.data
            data: undefined;
            // 831 obf: bootstrap.append
            append: undefined;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 831 obf: bootstrap.bvh.DELETE
DiskCache.DELETE = field_5153 as {
    id: number;
    name: string;
    method_481: (
        arg0: {
            // 831 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.filename
            filename: unknown;
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 831 obf: bootstrap.bvh.RESET
DiskCache.RESET = field_5154 as {
    id: number;
    name: string;
    method_481: (
        arg0: {
            // 831 obf: bootstrap._bfn
            method_154: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 831 obf: bootstrap.bvh._hes
DiskCache.field_1549 = field_5156 as {
    id: number;
    name: string;
    method_481: (
        arg0: {
            // 831 obf: bootstrap._duj
            method_1145: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 831 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 831 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 831 obf: bootstrap.bvh.BUSY
DiskCache.BUSY = field_5155 as { id: number; name: string };
