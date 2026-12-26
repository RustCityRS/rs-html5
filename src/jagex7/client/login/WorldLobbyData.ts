import { GameShell } from '../../framework/baseapp/GameShell';

// 858 obf: bootstrap.ej
export interface WorldLobbyData {
    // 858 obf: bootstrap.ej._oqf
    getWorldID: () => number;

    // 858 obf: bootstrap.ej._oqg
    setWorldID: (arg0: number) => void;

    // 858 obf: bootstrap.ej._oqh
    method_2009: () => unknown;

    // 858 obf: bootstrap.ej._oqi
    method_2711: (arg0: unknown) => void;

    // 858 obf: bootstrap.ej._oqk
    method_2712: () => unknown;

    // 858 obf: bootstrap.ej._oqm
    method_2713: (arg0: unknown) => void;

    // 858 obf: bootstrap.ej._oqo
    method_2714: () => unknown;

    // 858 obf: bootstrap.ej._oqq
    method_2715: (arg0: unknown) => void;

    // 858 obf: bootstrap.ej._oqr
    method_2010: () => unknown;

    // 858 obf: bootstrap.ej._bfn
    equals: (arg0: WorldLobbyData) => boolean;

    // 858 obf: bootstrap.ej._nny
    getHTTPURL: () => string;

    // 858 obf: bootstrap.ej._oqs
    getWSURL: () => string;
}

// 858 obf: bootstrap.ej.a
// 858 obf: bootstrap.ej
export const WorldLobbyData = (arg0: {
    // 858 obf: bootstrap._cqg
    worldId: number;
    // 858 obf: bootstrap._cqh
    field_2273: unknown;
    // 858 obf: bootstrap._cqj
    port: unknown;
    // 858 obf: bootstrap._cqk
    securePort: unknown;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: unknown;

    if (arg0.worldId !== undefined && arg0.field_2273 !== undefined && arg0.port !== undefined && arg0.securePort !== undefined) {
        var1 = arg0.worldId;
        var2 = arg0.field_2273;
        var3 = arg0.port;
        var4 = arg0.securePort;
    } else {
        throw new Error('1530 ');
    }

    const var5: WorldLobbyData = {
        // 858 obf: bootstrap.ej._oqf
        getWorldID(): number {
            return var1;
        },

        // 858 obf: bootstrap.ej._oqg
        setWorldID(arg0: number): void {
            var1 = arg0;
        },

        // 858 obf: bootstrap.ej._oqh
        method_2009() {
            return var2;
        },

        // 858 obf: bootstrap.ej._oqi
        method_2711(arg0: unknown): void {
            var2 = arg0;
        },

        // 858 obf: bootstrap.ej._oqk
        method_2712() {
            return var3;
        },

        // 858 obf: bootstrap.ej._oqm
        method_2713(arg0: unknown): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.ej._oqo
        method_2714() {
            return var4;
        },

        // 858 obf: bootstrap.ej._oqq
        method_2715(arg0: unknown): void {
            var4 = arg0;
        },

        // 858 obf: bootstrap.ej._oqr
        method_2010() {
            const var1 = GameShell.method_874();
            if ((var1 as typeof var1 & { isSecure: () => unknown }).isSecure()) {
                return var4;
            } else {
                return var3;
            }
        },

        // 858 obf: bootstrap.ej._bfn
        equals(arg0: WorldLobbyData): boolean {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_2009()) {
                return false;
            }
            if (var3 !== arg0.method_2712()) {
                return false;
            }
            if (var4 !== arg0.method_2714()) {
                return false;
            }
            return true;
        },

        // 858 obf: bootstrap.ej._nny
        getHTTPURL(): string {
            return (
                ((
                    GameShell.method_874() as {
                        getMaxDiskCacheSizeMB: () => unknown;
                        getWorkerPrefix: () => unknown;
                        getGameLogSpecs: () => unknown;
                        getModeGame: () => unknown;
                        method_841: () => unknown;
                        method_843: () => unknown;
                    } & { isSecure: () => unknown }
                ).isSecure()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var5.method_2010()
            );
        },

        // 858 obf: bootstrap.ej._oqs
        getWSURL(): string {
            return (
                ((
                    GameShell.method_874() as {
                        getMaxDiskCacheSizeMB: () => unknown;
                        getWorkerPrefix: () => unknown;
                        getGameLogSpecs: () => unknown;
                        getModeGame: () => unknown;
                        method_841: () => unknown;
                        method_843: () => unknown;
                    } & { isSecure: () => unknown }
                ).isSecure()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var5.method_2010()
            );
        }
    };
    return var5;
};
