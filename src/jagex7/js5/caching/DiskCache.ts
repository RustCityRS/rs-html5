import { IndexedList } from '../../datastructure/IndexedList';

// 783 obf: bootstrap.bed

// 783 obf: bootstrap.bed

// 783 obf: bootstrap.bed.c
const field_4278 = false;
// 783 obf: bootstrap.bed.g
const field_4279 = false;
// 783 obf: bootstrap.bed.s
const field_4280 = false;
// 783 obf: bootstrap.bed.q
const field_4281 = {
    // 783 obf: bootstrap.bed.id
    id: 0,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : '',

    // 783 obf: bootstrap.bed._dod
    method_393(
        arg0: {
            // 783 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 783 obf: bootstrap.bed.k
const field_4282 = {
    // 783 obf: bootstrap.bed.id
    id: 1,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : '',

    // 783 obf: bootstrap.bed._dod
    method_393(
        arg0: {
            // 783 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.data
            data: undefined;
            // 783 obf: bootstrap.append
            append: undefined;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 783 obf: bootstrap.bed.j
const field_4283 = {
    // 783 obf: bootstrap.bed.id
    id: 2,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : '',

    // 783 obf: bootstrap.bed._dod
    method_393(
        arg0: {
            // 783 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 783 obf: bootstrap.bed.e
const field_4284 = {
    // 783 obf: bootstrap.bed.id
    id: 3,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : '',

    // 783 obf: bootstrap.bed._dod
    method_393(
        arg0: {
            // 783 obf: bootstrap._bki
            method_388: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_388(arg1.onSuccess, arg1.onError);
    }
};
// 783 obf: bootstrap.bed.i
const field_4285 = {
    // 783 obf: bootstrap.bed.id
    id: 4,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : ''
};
// 783 obf: bootstrap.bed.o
const field_4286 = {
    // 783 obf: bootstrap.bed.id
    id: 5,
    // 783 obf: bootstrap.bed.name
    name: false ? {} : '',

    // 783 obf: bootstrap.bed._dod
    method_393(
        arg0: {
            // 783 obf: bootstrap._drg
            method_389: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_389(arg1.onSuccess, arg1.onError);
    }
};
// 783 obf: bootstrap.bed.b
const field_4287: unknown[] = [];

// 783 obf: bootstrap.bed.m
const method_3979 = () => {
    const var1 = field_4287.pop();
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

// 783 obf: bootstrap.bed.d
const method_3980 = (
    arg0:
        | {
              requestType: {
                  method_393: (
                      arg0: {
                          method_391: () => unknown;
                          method_390: () => unknown;
                          method_394: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_395: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_388: (arg0: unknown, arg1: unknown) => unknown;
                          method_389: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_4287.push(arg0);
};
// 783 obf: bootstrap.bed.h
const field_4288: unknown[] = [];

// 783 obf: bootstrap.bed.f
const method_3981 = () => {
    const var1 = field_4288.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 783 obf: bootstrap.bed.r
const method_3982 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_4288.push(arg0);
};
// 783 obf: bootstrap.bed.a
const field_4289 = {};

// 783 obf: bootstrap.bed.n
// 783 obf: bootstrap.bed
export const DiskCache = ((arg0?: {
    // 783 obf: bootstrap._drf
    method_390: () => void;

    // 783 obf: bootstrap._drb
    method_391: () => string;

    // 783 obf: bootstrap._drd
    method_392: () => void;

    // 783 obf: bootstrap._jo
    ready: () => unknown;

    // 783 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 783 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 783 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 783 obf: bootstrap._bki
    method_388: (arg0: () => void, arg1: unknown) => void;

    // 783 obf: bootstrap._drg
    method_389: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 783 obf: bootstrap._drf
        method_390: () => void;

        // 783 obf: bootstrap._drb
        method_391: () => string;

        // 783 obf: bootstrap._drd
        method_392: () => void;

        // 783 obf: bootstrap._jo
        ready: () => unknown;

        // 783 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 783 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 783 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 783 obf: bootstrap._bki
        method_388: (arg0: () => void, arg1: unknown) => void;

        // 783 obf: bootstrap._drg
        method_389: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7336 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_3979() as ReturnType<typeof method_3979> & {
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

    const method_7337 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7339 as ((arg0: typeof var3_2) => void) & typeof method_7339)(var3_2);
        }
    };

    const method_7338 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7339 as ((arg0: typeof var3_2) => void) & typeof method_7339)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7339 = (
        arg0:
            | {
                  // 783 obf: bootstrap.requestType
                  requestType: {
                      method_393: (
                          arg0: {
                              method_391: () => string;
                              method_390: () => void;
                              method_394: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_395: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_388: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_389: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_393 === undefined) {
            throw new Error('1124 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_393 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_3980 as ((arg0_2: typeof arg0) => void) & typeof method_3980)(arg0);
    };

    const method_7340 = (): void => {
        var2 = new IndexedList();
    };

    const method_7341 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 783 obf: bootstrap.filename
                  filename: unknown;
                  // 783 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.method_386() as
                | {
                      // 783 obf: bootstrap.filename
                      filename: unknown;
                      // 783 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.method_387() as
                | {
                      // 783 obf: bootstrap.filename
                      filename: unknown;
                      // 783 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_3982 as ((arg0: typeof var1) => void) & typeof method_3982)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_3981() as
                | {
                      // 783 obf: bootstrap.filename
                      filename: unknown;
                      // 783 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_384(var1);
        }
    };

    const method_7342 = (arg0: unknown) => {
        for (let var1 = var2.method_386(); var1 !== undefined; var1 = var2.method_387()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('1125 ');
    }
    var1 = arg0;
    var1.method_392 = method_7337;
    method_7340();

    const var7 = {
        // 783 obf: bootstrap.bed._drb
        method_391(): string {
            return var6;
        },

        // 783 obf: bootstrap.bed._drf
        method_390(): void {
            var1.method_390();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_391();
        },

        method_394: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 783 obf: bootstrap.bed.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_4285;
            }
            return method_7342(arg0);
        },

        // 783 obf: bootstrap.bed._gwa
        method_395(arg0: unknown, arg1: unknown): boolean {
            if (method_7342(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 783 obf: bootstrap.bed.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7342(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7336(field_4282, arg0, arg3, arg4) as ReturnType<typeof method_7336> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7341(arg0, field_4282);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7343(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7343(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 783 obf: bootstrap.bed.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7342(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7336(field_4281, arg0, arg1, arg2);
                return;
            }
            method_7341(arg0, field_4281);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7343(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7343(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 783 obf: bootstrap.bed.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7342(arg0) !== undefined) {
                method_7336(field_4283, arg0, arg1, arg2);
                return;
            }
            method_7341(arg0, field_4283);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7343(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7343(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 783 obf: bootstrap.bed._bki
        method_388(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_3979() as ReturnType<typeof method_3979> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_393: (
                            arg0: {
                                // 783 obf: bootstrap._bki
                                method_388: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 783 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 783 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_4284;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7336(field_4284, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_388((): void => {
                method_7340();
                var5 = false;
                var4 = false;
                method_7337();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 783 obf: bootstrap.bed._drg
        method_389(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7336(field_4286, undefined, arg0, arg1);
                return;
            }
            var1.method_389(arg0, arg1);
        }
    } as {
        // 783 obf: bootstrap.bed._drb
        method_391: () => string;

        // 783 obf: bootstrap.bed._drf
        method_390: () => void;

        // 783 obf: bootstrap.bed._gvy
        method_394: () => unknown;

        // 783 obf: bootstrap.bed._jo
        ready: () => unknown;

        // 783 obf: bootstrap.bed.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 783 obf: bootstrap.bed._gwa
        method_395: (arg0: unknown, arg1: unknown) => boolean;

        // 783 obf: bootstrap.bed.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 783 obf: bootstrap.bed.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 783 obf: bootstrap.bed.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 783 obf: bootstrap.bed._bki
        method_388: (arg0: () => void, arg1: unknown) => undefined;

        // 783 obf: bootstrap.bed._drg
        method_389: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7343 = (arg0: unknown): void => {
        method_7341(arg0, undefined);
        method_7338(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_390: () => void;
    method_391: () => unknown;
    method_392: () => void;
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
    method_388: (arg0: () => void, arg1: unknown) => void;
    method_389: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_391: () => string;
    method_390: () => void;
    method_394: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_395: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_388: (arg0: () => void, arg1: unknown) => undefined;
    method_389: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 783 obf: bootstrap.bed.printStacks
    printStacks: () => void;
    // 783 obf: bootstrap.bed._gwc
    field_544: {
        id: number;
        name: string;
        method_393: (
            arg0: {
                // 783 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 783 obf: bootstrap.filename
                filename: unknown;
                // 783 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 783 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 783 obf: bootstrap.bed.WRITE
    WRITE: {
        id: number;
        name: string;
        method_393: (
            arg0: {
                // 783 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 783 obf: bootstrap.filename
                filename: unknown;
                // 783 obf: bootstrap.data
                data: undefined;
                // 783 obf: bootstrap.append
                append: undefined;
                // 783 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 783 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 783 obf: bootstrap.bed.DELETE
    DELETE: {
        id: number;
        name: string;
        method_393: (
            arg0: {
                // 783 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 783 obf: bootstrap.filename
                filename: unknown;
                // 783 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 783 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 783 obf: bootstrap.bed.RESET
    RESET: {
        id: number;
        name: string;
        method_393: (
            arg0: {
                // 783 obf: bootstrap._bki
                method_388: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 783 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 783 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 783 obf: bootstrap.bed._gwe
    field_545: {
        id: number;
        name: string;
        method_393: (
            arg0: {
                // 783 obf: bootstrap._drg
                method_389: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 783 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 783 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 783 obf: bootstrap.bed.BUSY
    BUSY: { id: number; name: string };
};

// 783 obf: bootstrap.bed.printStacks
DiskCache.printStacks = (): void => {};
// 783 obf: bootstrap.bed._gwc
DiskCache.field_544 = field_4281 as {
    id: number;
    name: string;
    method_393: (
        arg0: {
            // 783 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 783 obf: bootstrap.bed.WRITE
DiskCache.WRITE = field_4282 as {
    id: number;
    name: string;
    method_393: (
        arg0: {
            // 783 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.data
            data: undefined;
            // 783 obf: bootstrap.append
            append: undefined;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 783 obf: bootstrap.bed.DELETE
DiskCache.DELETE = field_4283 as {
    id: number;
    name: string;
    method_393: (
        arg0: {
            // 783 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.filename
            filename: unknown;
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 783 obf: bootstrap.bed.RESET
DiskCache.RESET = field_4284 as {
    id: number;
    name: string;
    method_393: (
        arg0: {
            // 783 obf: bootstrap._bki
            method_388: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 783 obf: bootstrap.bed._gwe
DiskCache.field_545 = field_4286 as {
    id: number;
    name: string;
    method_393: (
        arg0: {
            // 783 obf: bootstrap._drg
            method_389: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 783 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 783 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 783 obf: bootstrap.bed.BUSY
DiskCache.BUSY = field_4285 as { id: number; name: string };
