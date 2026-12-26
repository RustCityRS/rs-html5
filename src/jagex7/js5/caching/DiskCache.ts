import { IndexedList } from '../../datastructure/IndexedList';

// 780 obf: bootstrap.bdi

// 780 obf: bootstrap.bdi

// 780 obf: bootstrap.bdi.c
const field_4460 = false;
// 780 obf: bootstrap.bdi.h
const field_4461 = false;
// 780 obf: bootstrap.bdi.r
const field_4462 = false;
// 780 obf: bootstrap.bdi.i
const field_4463 = {
    // 780 obf: bootstrap.bdi.id
    id: 0,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : '',

    // 780 obf: bootstrap.bdi._dpb
    method_505(
        arg0: {
            // 780 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.readFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 780 obf: bootstrap.bdi.n
const field_4464 = {
    // 780 obf: bootstrap.bdi.id
    id: 1,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : '',

    // 780 obf: bootstrap.bdi._dpb
    method_505(
        arg0: {
            // 780 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.data
            data: undefined;
            // 780 obf: bootstrap.append
            append: undefined;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.writeFile(arg1.filename, arg1.data, arg1.append, arg1.onSuccess, arg1.onError);
        arg1.data = undefined;
        arg1.append = undefined;
    }
};
// 780 obf: bootstrap.bdi.m
const field_4465 = {
    // 780 obf: bootstrap.bdi.id
    id: 2,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : '',

    // 780 obf: bootstrap.bdi._dpb
    method_505(
        arg0: {
            // 780 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.deleteFile(arg1.filename, arg1.onSuccess, arg1.onError);
    }
};
// 780 obf: bootstrap.bdi.f
const field_4466 = {
    // 780 obf: bootstrap.bdi.id
    id: 3,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : '',

    // 780 obf: bootstrap.bdi._dpb
    method_505(
        arg0: {
            // 780 obf: bootstrap._bkr
            method_179: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_179(arg1.onSuccess, arg1.onError);
    }
};
// 780 obf: bootstrap.bdi.k
const field_4467 = {
    // 780 obf: bootstrap.bdi.id
    id: 4,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : ''
};
// 780 obf: bootstrap.bdi.e
const field_4468 = {
    // 780 obf: bootstrap.bdi.id
    id: 5,
    // 780 obf: bootstrap.bdi.name
    name: false ? {} : '',

    // 780 obf: bootstrap.bdi._dpb
    method_505(
        arg0: {
            // 780 obf: bootstrap._dsb
            method_439: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ): void {
        arg0.method_439(arg1.onSuccess, arg1.onError);
    }
};
// 780 obf: bootstrap.bdi.b
const field_4469: unknown[] = [];

// 780 obf: bootstrap.bdi.o
const method_4130 = () => {
    const var1 = field_4469.pop();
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

// 780 obf: bootstrap.bdi.d
const method_4131 = (
    arg0:
        | {
              requestType: {
                  method_505: (
                      arg0: {
                          method_436: () => unknown;
                          method_438: () => unknown;
                          method_506: () => unknown;
                          ready: () => unknown;
                          getFileStatus: (arg0: unknown) => unknown;
                          method_507: (arg0: unknown, arg1: unknown) => unknown;
                          writeFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown, arg4?: unknown) => unknown;
                          readFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          deleteFile: (arg0: unknown, arg1?: unknown, arg2?: unknown) => unknown;
                          method_179: (arg0: unknown, arg1: unknown) => unknown;
                          method_439: (arg0: unknown, arg1: unknown) => unknown;
                      },
                      arg1: unknown
                  ) => void;
                  id: number;
              };
          }
        | undefined
): void => {
    field_4469.push(arg0);
};
// 780 obf: bootstrap.bdi.j
const field_4470: unknown[] = [];

// 780 obf: bootstrap.bdi.g
const method_4132 = () => {
    const var1 = field_4470.pop();
    if (var1 === undefined) {
        return {
            filename: undefined,
            state: undefined
        };
    } else {
        return var1;
    }
};

// 780 obf: bootstrap.bdi.q
const method_4133 = (arg0: { filename: unknown; state: undefined } | undefined): void => {
    field_4470.push(arg0);
};
// 780 obf: bootstrap.bdi.a
const field_4471 = {};

// 780 obf: bootstrap.bdi.p
// 780 obf: bootstrap.bdi
export const DiskCache = ((arg0?: {
    // 780 obf: bootstrap._dsa
    method_438: () => void;

    // 780 obf: bootstrap._drw
    method_436: () => string;

    // 780 obf: bootstrap._dry
    method_437: () => void;

    // 780 obf: bootstrap._ji
    ready: () => unknown;

    // 780 obf: bootstrap.writeFile
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: (arg0: unknown) => void,
        arg4: (arg0: unknown, arg1?: unknown) => void
    ) => void;

    // 780 obf: bootstrap.readFile
    readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

    // 780 obf: bootstrap.deleteFile
    deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

    // 780 obf: bootstrap._bkr
    method_179: (arg0: () => void, arg1: unknown) => void;

    // 780 obf: bootstrap._dsb
    method_439: (arg0: unknown, arg1: unknown) => void;
}) => {
    let var1: {
        // 780 obf: bootstrap._dsa
        method_438: () => void;

        // 780 obf: bootstrap._drw
        method_436: () => string;

        // 780 obf: bootstrap._dry
        method_437: () => void;

        // 780 obf: bootstrap._ji
        ready: () => unknown;

        // 780 obf: bootstrap.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: (arg0: unknown) => void,
            arg4: (arg0: unknown, arg1?: unknown) => void
        ) => void;

        // 780 obf: bootstrap.readFile
        readFile: (arg0: unknown, arg1: (arg0: unknown, arg1: unknown) => void, arg2: (arg0: unknown, arg1?: unknown) => void) => void;

        // 780 obf: bootstrap.deleteFile
        deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;

        // 780 obf: bootstrap._bkr
        method_179: (arg0: () => void, arg1: unknown) => void;

        // 780 obf: bootstrap._dsb
        method_439: (arg0: unknown, arg1: unknown) => void;
    };
    let var2: IndexedList;
    const var3: ({ filename: undefined; requestType: undefined } | undefined)[] = [];
    let var4 = false;
    let var5 = false;
    let var6 = 'Wait...';

    const method_7321 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1 = method_4130() as ReturnType<typeof method_4130> & {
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

    const method_7322 = (): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3.shift();
            (method_7324 as ((arg0: typeof var3_2) => void) & typeof method_7324)(var3_2);
        }
    };

    const method_7323 = (arg0: unknown): void => {
        const var1 = var3.length;
        for (let var2 = 0; var2 < var1; var2++) {
            const var3_2 = var3[var2];
            if (var3_2!.filename === arg0 || (var3_2!.filename === undefined && var2 === 0)) {
                var3.splice(var2, 1);
                (method_7324 as ((arg0: typeof var3_2) => void) & typeof method_7324)(var3_2);
                break;
            } else if (var3_2!.filename === undefined) {
                break;
            }
        }
    };

    const method_7324 = (
        arg0:
            | {
                  // 780 obf: bootstrap.requestType
                  requestType: {
                      method_505: (
                          arg0: {
                              method_436: () => string;
                              method_438: () => void;
                              method_506: () => unknown;
                              ready: () => boolean;
                              getFileStatus: (arg0: unknown) => { id: unknown; name: unknown } | undefined;
                              method_507: (arg0: unknown, arg1: unknown) => boolean;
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
                              method_179: (arg0: () => unknown, arg1: unknown) => undefined;
                              method_439: (arg0: unknown, arg1: unknown) => undefined;
                          },
                          arg1: unknown
                      ) => void;
                      id: number;
                  };
              }
            | undefined
    ): void => {
        if (arg0!.requestType.method_505 === undefined) {
            throw new Error('848 ' + arg0!.requestType.id);
        }
        (arg0!.requestType.method_505 as (arg0_2: typeof var7, arg1: typeof arg0) => void)(var7, arg0);
        (method_4131 as ((arg0_2: typeof arg0) => void) & typeof method_4131)(arg0);
    };

    const method_7325 = (): void => {
        var2 = new IndexedList();
    };

    const method_7326 = (arg0: unknown, arg1?: unknown) => {
        let var1:
            | {
                  // 780 obf: bootstrap.filename
                  filename: unknown;
                  // 780 obf: bootstrap.state
                  state: {} | null | undefined;
              }
            | undefined;

        for (
            var1 = var2.method_382() as
                | {
                      // 780 obf: bootstrap.filename
                      filename: unknown;
                      // 780 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1 !== undefined;
            var1 = var2.method_383() as
                | {
                      // 780 obf: bootstrap.filename
                      filename: unknown;
                      // 780 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined
        ) {
            if (var1.filename === arg0) {
                if (arg1 === undefined) {
                    var2.remove();
                    (method_4133 as ((arg0: typeof var1) => void) & typeof method_4133)(var1);
                } else {
                    var1.state = arg1;
                }
                return;
            }
        }
        if (arg1 !== undefined) {
            var1 = method_4132() as
                | {
                      // 780 obf: bootstrap.filename
                      filename: unknown;
                      // 780 obf: bootstrap.state
                      state: {} | null | undefined;
                  }
                | undefined;
            var1!.filename = arg0;
            var1!.state = arg1;
            var2.method_473(var1);
        }
    };

    const method_7327 = (arg0: unknown) => {
        for (let var1 = var2.method_382(); var1 !== undefined; var1 = var2.method_383()) {
            if ((var1 as typeof var1 & { filename: unknown }).filename === arg0) {
                return (var1 as typeof var1 & { state: unknown }).state;
            }
        }
        return undefined;
    };

    if (arg0 === undefined) {
        throw new Error('849 ');
    }
    var1 = arg0;
    var1.method_437 = method_7322;
    method_7325();

    const var7 = {
        // 780 obf: bootstrap.bdi._drw
        method_436(): string {
            return var6;
        },

        // 780 obf: bootstrap.bdi._dsa
        method_438(): void {
            var1.method_438();
            var6 = (var2 === undefined ? '' : 'FQ:' + var2.getSize()) + ', ' + var1.method_436();
        },

        method_506: () => var2.getSize(),

        ready(): unknown {
            return var1.ready() && !var4;
        },

        // 780 obf: bootstrap.bdi.getFileStatus
        getFileStatus(arg0: unknown) {
            if (!var15()) {
                return field_4467;
            }
            return method_7327(arg0);
        },

        // 780 obf: bootstrap.bdi._gwn
        method_507(arg0: unknown, arg1: unknown): boolean {
            if (method_7327(arg0) === arg1) {
                return true;
            }
            for (let var1 = 0; var1 < var3.length; var1++) {
                if (var3[var1]!.filename === arg0 && var3[var1]!.requestType === arg1) {
                    return true;
                }
            }
            return false;
        },

        // 780 obf: bootstrap.bdi.writeFile
        writeFile(
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) {
            const var1_2 = method_7327(arg0);
            if (!var15() || var1_2 !== undefined) {
                const var2 = method_7321(field_4464, arg0, arg3, arg4) as ReturnType<typeof method_7321> & {
                    data: unknown;
                    append: unknown;
                };
                var2.data = arg1;
                var2.append = arg2;
                return;
            }
            method_7326(arg0, field_4464);
            var1.writeFile(
                arg0,
                arg1,
                arg2,
                (arg0: unknown): void => {
                    method_7328(arg0);
                    if (arg3 !== undefined) {
                        arg3(arg0);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7328(arg0);
                    if (arg4 !== undefined) {
                        (arg4 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg4)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 780 obf: bootstrap.bdi.readFile
        readFile(arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            const var1_2 = method_7327(arg0);
            if (!var15() || var1_2 !== undefined) {
                method_7321(field_4463, arg0, arg1, arg2);
                return;
            }
            method_7326(arg0, field_4463);
            var1.readFile(
                arg0,
                (arg0: unknown, arg1_2: unknown): void => {
                    method_7328(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0, arg1_2);
                    }
                },
                (arg0: unknown, arg1?: unknown): void => {
                    method_7328(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 780 obf: bootstrap.bdi.deleteFile
        deleteFile(arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) {
            if (!var15() || method_7327(arg0) !== undefined) {
                method_7321(field_4465, arg0, arg1, arg2);
                return;
            }
            method_7326(arg0, field_4465);
            var1.deleteFile(
                arg0,
                (arg0: unknown): void => {
                    method_7328(arg0);
                    if (arg1 !== undefined) {
                        arg1(arg0);
                    }
                },
                (arg0: unknown): void => {
                    method_7328(arg0);
                    if (arg2 !== undefined) {
                        (arg2 as ((arg0_2: typeof arg0, arg1: string | {}) => void) & typeof arg2)(arg0, false ? {} : '');
                    }
                }
            );
        },

        // 780 obf: bootstrap.bdi._bkr
        method_179(arg0: () => void, arg1: unknown) {
            var4 = true;
            if (!var1.ready()) {
                const var1_2 = method_4130() as ReturnType<typeof method_4130> & {
                    requestType: {
                        id: number;
                        name: {};
                        method_505: (
                            arg0: {
                                // 780 obf: bootstrap._bkr
                                method_179: (arg0: unknown, arg1: unknown) => void;
                            },
                            arg1: {
                                // 780 obf: bootstrap.onSuccess
                                onSuccess: unknown;
                                // 780 obf: bootstrap.onError
                                onError: unknown;
                            }
                        ) => void;
                    };
                    filename: undefined;
                    onSuccess: () => void;
                    onError: unknown;
                };
                var1_2.requestType = field_4466;
                var1_2.filename = undefined;
                var1_2.onSuccess = arg0;
                var1_2.onError = arg1;
                (var3.unshift as ((arg0: typeof var1_2) => number) & typeof var3.unshift)(var1_2);
                return;
            } else if (var5 || var2.getSize() > 0) {
                method_7321(field_4466, undefined, arg0, arg1);
                return;
            }

            var5 = true;
            var1.method_179((): void => {
                method_7325();
                var5 = false;
                var4 = false;
                method_7322();
                if (arg0 !== undefined) {
                    arg0();
                }
            }, arg1);
        },

        // 780 obf: bootstrap.bdi._dsb
        method_439(arg0: unknown, arg1: unknown) {
            if (!var15()) {
                method_7321(field_4468, undefined, arg0, arg1);
                return;
            }
            var1.method_439(arg0, arg1);
        }
    } as {
        // 780 obf: bootstrap.bdi._drw
        method_436: () => string;

        // 780 obf: bootstrap.bdi._dsa
        method_438: () => void;

        // 780 obf: bootstrap.bdi._gwl
        method_506: () => unknown;

        // 780 obf: bootstrap.bdi._ji
        ready: () => unknown;

        // 780 obf: bootstrap.bdi.getFileStatus
        getFileStatus: (arg0: unknown) => unknown;

        // 780 obf: bootstrap.bdi._gwn
        method_507: (arg0: unknown, arg1: unknown) => boolean;

        // 780 obf: bootstrap.bdi.writeFile
        writeFile: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3?: (arg0: unknown) => void,
            arg4?: (arg0: unknown, arg1: string) => void
        ) => undefined;

        // 780 obf: bootstrap.bdi.readFile
        readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 780 obf: bootstrap.bdi.deleteFile
        deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;

        // 780 obf: bootstrap.bdi._bkr
        method_179: (arg0: () => void, arg1: unknown) => undefined;

        // 780 obf: bootstrap.bdi._dsb
        method_439: (arg0: unknown, arg1: unknown) => undefined;
    };

    const var15 = var7.ready;
    const method_7328 = (arg0: unknown): void => {
        method_7326(arg0, undefined);
        method_7323(arg0);
    };

    return var7;
}) as ((arg0?: {
    method_438: () => void;
    method_436: () => unknown;
    method_437: () => void;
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
    method_179: (arg0: () => void, arg1: unknown) => void;
    method_439: (arg0: unknown, arg1: unknown) => void;
}) => {
    method_436: () => string;
    method_438: () => void;
    method_506: () => unknown;
    ready: () => boolean;
    getFileStatus: (arg0: unknown) => { id: number; name: string } | undefined;
    method_507: (arg0: unknown, arg1: unknown) => boolean;
    writeFile: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3?: (arg0: unknown) => void,
        arg4?: (arg0: unknown, arg1: string) => void
    ) => undefined;
    readFile: (arg0: unknown, arg1?: (arg0: unknown, arg1: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    deleteFile: (arg0: unknown, arg1?: (arg0: unknown) => void, arg2?: (arg0: unknown, arg1: string) => void) => undefined;
    method_179: (arg0: () => void, arg1: unknown) => undefined;
    method_439: (arg0: unknown, arg1: unknown) => undefined;
}) & {
    // 780 obf: bootstrap.bdi.printStacks
    printStacks: () => void;
    // 780 obf: bootstrap.bdi._gwp
    field_722: {
        id: number;
        name: string;
        method_505: (
            arg0: {
                // 780 obf: bootstrap.readFile
                readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 780 obf: bootstrap.filename
                filename: unknown;
                // 780 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 780 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 780 obf: bootstrap.bdi.WRITE
    WRITE: {
        id: number;
        name: string;
        method_505: (
            arg0: {
                // 780 obf: bootstrap.writeFile
                writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
            },
            arg1: {
                // 780 obf: bootstrap.filename
                filename: unknown;
                // 780 obf: bootstrap.data
                data: undefined;
                // 780 obf: bootstrap.append
                append: undefined;
                // 780 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 780 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 780 obf: bootstrap.bdi.DELETE
    DELETE: {
        id: number;
        name: string;
        method_505: (
            arg0: {
                // 780 obf: bootstrap.deleteFile
                deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
            },
            arg1: {
                // 780 obf: bootstrap.filename
                filename: unknown;
                // 780 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 780 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 780 obf: bootstrap.bdi.RESET
    RESET: {
        id: number;
        name: string;
        method_505: (
            arg0: {
                // 780 obf: bootstrap._bkr
                method_179: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 780 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 780 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 780 obf: bootstrap.bdi._gwr
    field_723: {
        id: number;
        name: string;
        method_505: (
            arg0: {
                // 780 obf: bootstrap._dsb
                method_439: (arg0: unknown, arg1: unknown) => void;
            },
            arg1: {
                // 780 obf: bootstrap.onSuccess
                onSuccess: unknown;
                // 780 obf: bootstrap.onError
                onError: unknown;
            }
        ) => void;
    };
    // 780 obf: bootstrap.bdi.BUSY
    BUSY: { id: number; name: string };
};

// 780 obf: bootstrap.bdi.printStacks
DiskCache.printStacks = (): void => {};
// 780 obf: bootstrap.bdi._gwp
DiskCache.field_722 = field_4463 as {
    id: number;
    name: string;
    method_505: (
        arg0: {
            // 780 obf: bootstrap.readFile
            readFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 780 obf: bootstrap.bdi.WRITE
DiskCache.WRITE = field_4464 as {
    id: number;
    name: string;
    method_505: (
        arg0: {
            // 780 obf: bootstrap.writeFile
            writeFile: (arg0: unknown, arg1: undefined, arg2: undefined, arg3: unknown, arg4: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.data
            data: undefined;
            // 780 obf: bootstrap.append
            append: undefined;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 780 obf: bootstrap.bdi.DELETE
DiskCache.DELETE = field_4465 as {
    id: number;
    name: string;
    method_505: (
        arg0: {
            // 780 obf: bootstrap.deleteFile
            deleteFile: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.filename
            filename: unknown;
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 780 obf: bootstrap.bdi.RESET
DiskCache.RESET = field_4466 as {
    id: number;
    name: string;
    method_505: (
        arg0: {
            // 780 obf: bootstrap._bkr
            method_179: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 780 obf: bootstrap.bdi._gwr
DiskCache.field_723 = field_4468 as {
    id: number;
    name: string;
    method_505: (
        arg0: {
            // 780 obf: bootstrap._dsb
            method_439: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: {
            // 780 obf: bootstrap.onSuccess
            onSuccess: unknown;
            // 780 obf: bootstrap.onError
            onError: unknown;
        }
    ) => void;
};
// 780 obf: bootstrap.bdi.BUSY
DiskCache.BUSY = field_4467 as { id: number; name: string };
