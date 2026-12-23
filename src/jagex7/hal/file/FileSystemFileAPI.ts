// 858 bootstrap.bni (module 330)
import type { FileSuccess, FileFailure, ListSuccess, ReadSuccess } from './CacheStorage';
import type { LegacyFile, LegacyFileWriter, LegacyDirectory, LegacyFileSystem } from './LegacyStorage';
import { BrowserRuntime, type QuotaCallback, type QuotaErrorCallback } from '../../core/platform/BrowserRuntime';
import { WebGLSupportQuery } from '../render/WebGLSupportQuery';

const a = {
    create: true
};
const b: (Uint8Array<ArrayBuffer> | undefined)[] = [undefined];

export class FileSystemFileAPI {
    member3560: (() => void) | undefined;

    private fileSystem: LegacyFileSystem | null = null;

    private readonly directoryName: string | null;

    private directory: LegacyDirectory | null = null;
    private loaded = false;

    private readonly quota: number;

    private status = 'Wait...';

    constructor(directoryName: string, quota: number) {
        this.directoryName = directoryName;
        this.quota = quota;
        this.queryUsage(this.onQuota.bind(this), this.quotaError.bind(this));
    }

    member3238() {
        return this.status;
    }

    member3558() {
        this.queryUsage((B: number, A) => {
            const C = Math.floor(B / (1024 * 1024));
            this.status = 'Disk:' + C + 'M';
        });
    }

    ready() {
        return this.loaded;
    }

    writeFile(B: string, F: ArrayBuffer, C: boolean, H?: FileSuccess, G?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1386 ');
        }

        function onerror() {
            if (G !== undefined) {
                G(B, '');
            }
        }
        const D = (J: LegacyFileWriter) => {
            J.onwriteend = () => {
                if (H !== undefined) {
                    H(B);
                }
            };

            J.onerror = onerror;
            const K = this.createBlob(F);
            if (C) {
                J.seek(J.length);
            }
            J.write(K, 'application/octet-stream');
        };
        function E(J: LegacyFileWriter) {
            if (C) {
                D(J);
            } else {
                J.onwriteend = () => {
                    D(J);
                };

                J.onerror = onerror;
                J.truncate(0);
            }
        }

        this.directory.getFile(
            B,
            a,
            (J) => {
                J.createWriter(E, onerror);
            },
            onerror
        );
    }

    readFile(A: string, F?: ReadSuccess, D?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1387 ');
        }

        function B() {
            if (D !== undefined) {
                D(A, '');
            }
        }
        function E(H: File) {
            const fileReader = new FileReader();
            fileReader.onloadend = (I) => {
                if (F !== undefined) {
                    const bytes = I.target.result;
                    if (typeof bytes !== 'string') {
                        F(A, bytes);
                    }
                }
            };
            fileReader.readAsArrayBuffer(H);
        }

        this.directory.getFile(
            A,
            {},
            (G) => {
                G.file(E, B);
            },
            B
        );
    }

    deleteFile(A: string, F?: FileSuccess, E?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1388 ');
        }

        function B() {
            if (E !== undefined) {
                E(A, '');
            }
        }
        function D() {
            if (F !== undefined) {
                F(A);
            }
        }

        this.directory.getFile(
            A,
            {},
            (G) => {
                G.remove(D, B);
            },
            B
        );
    }

    reset(B?: () => void, A?: () => void) {
        if (!this.loaded) {
            throw new Error('1389 ');
        }
        this.loaded = false;
        this.directory.removeRecursively(() => {
            this.directory = null;
            this.openDirectory();
            if (B !== undefined) {
                B();
            }
        }, A);
    }

    listFiles(G: ListSuccess, F?: FileFailure) {
        if (!this.loaded) {
            throw new Error('1390 ');
        }
        const E = this.directory.createReader();
        const D: Record<string, { name: string; member3781?: Date; size?: number }> = {};
        let C = 0;
        let B = false;
        function A(I: LegacyFile[]) {
            let H: number;

            if (I.length === 0) {
                B = true;
                if (C === 0) {
                    G(D);
                }
                return;
            }
            for (H = 0; H < I.length; H++) {
                const J: { name: string; member3781?: Date; size?: number } = {
                    name: I[H].name
                };
                D[I[H].name] = J;
                (function (K: { name: string; member3781?: Date; size?: number }) {
                    I[H].getMetadata(
                        (L) => {
                            K.member3781 = L.modificationTime;
                            K.size = L.size;
                            C--;
                            if (B && C === 0) {
                                G(D);
                                return;
                            }
                        },
                        () => {
                            K.member3781 = new Date();
                            K.size = 0;
                            C--;
                            if (B && C === 0) {
                                G(D);
                                return;
                            }
                        }
                    );
                })(J);
                C++;
            }
            E.readEntries(A, F === undefined ? undefined : () => F('', ''));
        }
        E.readEntries(A, F === undefined ? undefined : () => F('', ''));
    }

    private queryUsage(B: QuotaCallback, A?: QuotaErrorCallback) {
        if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
            BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').queryUsageAndQuota(B, A);
        } else if (BrowserRuntime.getPrefixedProperty(window, 'storageInfo') !== undefined) {
            BrowserRuntime.getPrefixedProperty(window, 'storageInfo').queryUsageAndQuota(
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
                B,
                A
            );
        } else {
            throw new Error('1382 ');
        }
    }

    private openDirectory() {
        this.createDirectories(this.directoryName.split('/'), this.fileSystem.root);
    }

    private onFileSystem(A: LegacyFileSystem) {
        this.fileSystem = A;
        this.openDirectory();
    }

    private onError(A: DOMException) {
        throw new Error('1383 ' + A.code);
    }

    private createDirectories(C: string[], B: LegacyDirectory) {
        const A = C.shift();
        B.getDirectory(
            A,
            a,
            (D) => {
                if (C.length > 0) {
                    this.createDirectories(C, D);
                } else {
                    this.directory = D;
                    this.loaded = true;
                    if (this.member3560 !== undefined) {
                        this.member3560();
                    }
                }
            },
            (D) => {
                console.log('FileSystemFileAPI: Error creating directory.');
                console.log(D);
            }
        );
    }

    private onQuota(D: number, B: number) {
        if (B >= this.quota) {
            BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem')(
                window.PERSISTENT,
                B,
                this.onFileSystem.bind(this),
                this.onError.bind(this)
            );
        } else {
            const A = (E: number) => {
                BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem')(
                    window.PERSISTENT,
                    E,
                    this.onFileSystem.bind(this),
                    this.onError.bind(this)
                );
            };
            function C() {}
            if (BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage') !== undefined) {
                BrowserRuntime.getPrefixedProperty(navigator, 'persistentStorage').requestQuota(this.quota, A, C);
            } else {
                BrowserRuntime.getPrefixedProperty(window, 'storageInfo').requestQuota(
                    BrowserRuntime.getPrefixedProperty(window, 'storageInfo').PERSISTENT,
                    this.quota,
                    A,
                    C
                );
            }
        }
    }

    private quotaError() {}

    private createBlob(B: ArrayBuffer) {
        if (WebGLSupportQuery.isBlobSupported()) {
            const prefixedProperty = BrowserRuntime.getPrefixedProperty(window, 'Blob');
            b[0] = new Uint8Array(B);
            return new prefixedProperty(b, {
                type: 'application/octet-binary'
            });
        } else if (WebGLSupportQuery.isBlobBuilderSupported()) {
            const D = BrowserRuntime.getPrefixedProperty(window, 'BlobBuilder');
            const C = D();
            C.append(B);
            return C.getBlob('application/octet-binary');
        }
        throw new Error('1385 ');
    }
}

window.requestFileSystem = BrowserRuntime.getPrefixedProperty(window, 'requestFileSystem');
