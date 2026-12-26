import { ModeWhere } from '../constants/ModeWhere';
import { GameShell } from '../framework/baseapp/GameShell';

// 780 obf: bootstrap.bqg
export interface class_68 {
    // 780 obf: bootstrap.bqg._nwa
    getWorldID: () => number;

    // 780 obf: bootstrap.bqg._nwb
    method_3309: (arg0: number) => void;

    // 780 obf: bootstrap.bqg._nwd
    method_3308: () => string;

    // 780 obf: bootstrap.bqg._nwf
    method_3310: (arg0: string) => void;

    // 780 obf: bootstrap.bqg._coq
    method_3307: () => boolean;

    // 780 obf: bootstrap.bqg._nwh
    method_3311: () => number;

    // 780 obf: bootstrap.bqg._bez
    method_779: (arg0: class_68) => boolean;

    // 780 obf: bootstrap.bqg._muv
    method_1554: () => string;

    // 780 obf: bootstrap.bqg._nwi
    method_3312: () => string;
}

// 780 obf: bootstrap.bqg.a
// 780 obf: bootstrap.bqg
export const class_68 = (arg0: {
    // 780 obf: bootstrap._com
    worldId: number;
    // 780 obf: bootstrap._coo
    field_3655: string;
    // 780 obf: bootstrap._coq
    method_3307: boolean;
}) => {
    let var1: number;

    let var2: string;

    let var3 = false;

    if (arg0.worldId !== undefined && arg0.field_3655 !== undefined && arg0.method_3307 !== undefined) {
        var1 = arg0.worldId;
        var2 = arg0.field_3655;
        var3 = arg0.method_3307;
    } else {
        throw new Error('1264 ');
    }

    const var4: class_68 = {
        // 780 obf: bootstrap.bqg._nwa
        getWorldID(): number {
            return var1;
        },

        // 780 obf: bootstrap.bqg._nwb
        method_3309(arg0: number): void {
            var1 = arg0;
        },

        // 780 obf: bootstrap.bqg._nwd
        method_3308(): string {
            return var2;
        },

        // 780 obf: bootstrap.bqg._nwf
        method_3310(arg0: string): void {
            var2 = arg0;
        },

        // 780 obf: bootstrap.bqg._coq
        method_3307(): boolean {
            return var3;
        },

        // 780 obf: bootstrap.bqg._nwh
        method_3311() {
            const var1_2 = GameShell.method_470();
            if ((var1_2 as typeof var1_2 & { method_412: () => unknown }).method_412() !== ModeWhere.field_555) {
                if (var3) {
                    return ((var1_2 as typeof var1_2 & { method_416: () => unknown }).method_416() ? 5e4 : 12e3) + var1;
                } else {
                    return ((var1_2 as typeof var1_2 & { method_416: () => unknown }).method_416() ? 5e4 : 7e3) + var1;
                }
            } else if ((var1_2 as typeof var1_2 & { method_416: () => unknown }).method_416()) {
                return 443;
            } else {
                return 80;
            }
        },

        // 780 obf: bootstrap.bqg._bez
        method_779(arg0: class_68): boolean {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_3308()) {
                return false;
            }
            if (var3 !== arg0.method_3307()) {
                return false;
            }
            return true;
        },

        // 780 obf: bootstrap.bqg._muv
        method_1554(): string {
            return (
                ((
                    GameShell.method_470() as {
                        method_406: () => unknown;
                        method_408: () => unknown;
                        method_410: () => unknown;
                        method_414: () => unknown;
                        method_418: () => unknown;
                    } & { method_416: () => unknown }
                ).method_416()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var4.method_3311()
            );
        },

        // 780 obf: bootstrap.bqg._nwi
        method_3312(): string {
            return (
                ((
                    GameShell.method_470() as {
                        method_406: () => unknown;
                        method_408: () => unknown;
                        method_410: () => unknown;
                        method_414: () => unknown;
                        method_418: () => unknown;
                    } & { method_416: () => unknown }
                ).method_416()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var4.method_3311()
            );
        }
    };
    return var4;
};
