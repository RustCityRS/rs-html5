// 822 obf: bootstrap.ce
export class FileSystemBackup {
    // 822 obf: bootstrap.ce.log
    log: (arg0: string) => void;

    // 822 obf: bootstrap.ce.<init>
    constructor(arg0?: {
        // 822 obf: bootstrap._hax
        field_3738: unknown;
        // 822 obf: bootstrap.silent
        silent: boolean;
        // 822 obf: bootstrap._vci
        field_3739: string;
    }) {
        let var1 = {} as {
            // 822 obf: bootstrap.log
            log: () => void;
        };
        var1.log = (): void => {};
        if (arg0 !== undefined && arg0.field_3738 !== undefined) {
            var1 = arg0.field_3738 as {
                // 822 obf: bootstrap.log
                log: () => void;
            };
        } else if (arg0 === undefined || arg0.silent !== true) {
        }
        let var2: string;
        if (arg0 !== undefined && arg0.field_3739 !== undefined) {
            var2 = arg0.field_3739;
        }
        let var3:
            | {
                  // 822 obf: bootstrap.createWriter
                  createWriter: (
                      arg0: (arg0: {
                          // 822 obf: bootstrap.onwriteend
                          onwriteend: (arg0?: unknown) => void;

                          // 822 obf: bootstrap.onerror
                          onerror: (arg0?: unknown) => void;

                          // 822 obf: bootstrap.seek
                          seek: (arg0: number) => void;
                          // 822 obf: bootstrap.length
                          length: number;

                          // 822 obf: bootstrap.write
                          write: (arg0: Blob) => void;
                      }) => void,
                      arg1: (arg0?: {
                          // 822 obf: bootstrap._lln
                          code: unknown;
                      }) => void
                  ) => void;
              }
            | undefined = undefined;
        let var4 = new Array<string>();
        const method_7936 = (arg0?: {
            // 822 obf: bootstrap._lln
            code: unknown;
        }): void => {};
        let method_7937 = (arg0: {
            // 822 obf: bootstrap.root
            root: {
                getFile: (
                    arg0: unknown,
                    arg1: { create: boolean; field_3740: boolean },
                    arg2: (arg0: { createWriter: (arg0: unknown, arg1: unknown) => unknown }) => void,
                    arg3: (arg0?: {
                        // 822 obf: bootstrap._lln
                        code: unknown;
                    }) => void
                ) => void;
            };
        }): void => {
            arg0.root.getFile(
                var2,
                {
                    create: true,
                    field_3740: true
                },
                (arg0: {
                    // 822 obf: bootstrap.createWriter
                    createWriter: (
                        arg0: (arg0: {
                            // 822 obf: bootstrap.onwriteend
                            onwriteend: (arg0?: unknown) => void;

                            // 822 obf: bootstrap.onerror
                            onerror: (arg0?: unknown) => void;

                            // 822 obf: bootstrap.seek
                            seek: (arg0: number) => void;
                            // 822 obf: bootstrap.length
                            length: number;

                            // 822 obf: bootstrap.write
                            write: (arg0: Blob) => void;
                        }) => void,
                        arg1: (arg0?: {
                            // 822 obf: bootstrap._lln
                            code: unknown;
                        }) => void
                    ) => void;
                }): void => {
                    var3 = arg0;
                },
                method_7936
            );
            (method_7937 as
                | ((arg0: {
                      // 822 obf: bootstrap.root
                      root: {
                          getFile: (
                              arg0: unknown,
                              arg1: { create: boolean; field_3740: boolean },
                              arg2: (arg0: { createWriter: (arg0: unknown, arg1: unknown) => unknown }) => void,
                              arg3: (arg0?: {
                                  // 822 obf: bootstrap._lln
                                  code: unknown;
                              }) => void
                          ) => void;
                      };
                  }) => void)
                | undefined) = undefined;
        };
        const method_7938 = (arg0: {
            // 822 obf: bootstrap.root
            root: {
                getFile: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: (arg0: { moveTo: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }) => void,
                    arg3: (arg0: {
                        // 822 obf: bootstrap._lln
                        code: unknown;
                    }) => void
                ) => void;
            };
        }): void => {
            arg0.root.getFile(
                var2,
                {},
                (arg0_2: {
                    moveTo: (
                        arg0: {
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: (arg0: unknown) => void,
                                arg3: (arg0: { code: unknown }) => void
                            ) => void;
                        },
                        arg1: string,
                        arg2: (arg0?: unknown) => void
                    ) => void;
                }): void => {
                    arg0_2.moveTo(arg0.root, var2 + '.backup', (arg0_2?: unknown): void => {
                        (method_7937 as ((arg0_2: typeof arg0) => void) & typeof method_7937)(arg0);
                    });
                },
                (arg0_2): void => {
                    if (arg0_2.code === (globalThis as typeof globalThis & { FileError: { INVALID_MODIFICATION_ERR: number } }).FileError.INVALID_MODIFICATION_ERR) {
                        (method_7937 as ((arg0_2: typeof arg0) => void) & typeof method_7937)(arg0);
                    } else {
                        method_7936(arg0_2);
                    }
                }
            );
        };
        (
            self.window as (Window & typeof globalThis) & {
                requestFileSystem: (
                    arg0: unknown,
                    arg1: number,
                    arg2: (arg0: {
                        // 822 obf: bootstrap.root
                        root: {
                            getFile: (
                                arg0: unknown,
                                arg1: unknown,
                                arg2: (arg0: { moveTo: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown }) => void,
                                arg3: (arg0: {
                                    // 822 obf: bootstrap._lln
                                    code: unknown;
                                }) => void
                            ) => void;
                        };
                    }) => void,
                    arg3: (arg0?: {
                        // 822 obf: bootstrap._lln
                        code: unknown;
                    }) => void
                ) => void;
            }
        ).requestFileSystem(
            (self.window as (Window & typeof globalThis) & { TEMPORARY: unknown }).TEMPORARY,
            5242880,
            method_7938,
            method_7936
        );
        let var8 = false;
        this.log = (arg0: string) => {
            var4.push(arg0 + '\n');
            if (var3 !== undefined && var8 === false) {
                var8 = true;
                var3.createWriter((arg0): void => {
                    arg0.onwriteend = (arg0?: unknown): void => {
                        var8 = false;
                    };

                    arg0.onerror = (arg0?: unknown): void => {
                        var8 = false;
                    };
                    arg0.seek(arg0.length);
                    const var1 = new Blob(var4, { type: 'text/plain' });
                    var4 = Array<string>();
                    arg0.write(var1);
                }, method_7936);
            }
        };
    }
}
