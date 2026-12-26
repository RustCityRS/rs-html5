import { ModeWhere } from '../constants/ModeWhere';
import { GameShell } from '../framework/baseapp/GameShell';

// 783 obf: bootstrap.bdg
export interface class_8 {
    // 783 obf: bootstrap.bdg._nvr
    getWorldID: () => number;

    // 783 obf: bootstrap.bdg._nvs
    method_1756: (arg0: number) => void;

    // 783 obf: bootstrap.bdg._nvu
    method_1755: () => string;

    // 783 obf: bootstrap.bdg._nvv
    method_1757: (arg0: string) => void;

    // 783 obf: bootstrap.bdg._cob
    method_1754: () => boolean;

    // 783 obf: bootstrap.bdg._nvw
    method_1758: () => number;

    // 783 obf: bootstrap.bdg._bep
    method_1759: (arg0: class_8) => boolean;

    // 783 obf: bootstrap.bdg._mua
    method_1760: () => string;

    // 783 obf: bootstrap.bdg._nvx
    method_1761: () => string;
}

// 783 obf: bootstrap.bdg.a
// 783 obf: bootstrap.bdg
export const class_8 = (arg0: {
    // 783 obf: bootstrap._cny
    worldId: number;
    // 783 obf: bootstrap._coa
    field_1730: string;
    // 783 obf: bootstrap._cob
    method_1754: boolean;
}) => {
    let var1: number;

    let var2: string;

    let var3 = false;

    if (arg0.worldId !== undefined && arg0.field_1730 !== undefined && arg0.method_1754 !== undefined) {
        var1 = arg0.worldId;
        var2 = arg0.field_1730;
        var3 = arg0.method_1754;
    } else {
        throw new Error('1548 ');
    }

    const var4: class_8 = {
        // 783 obf: bootstrap.bdg._nvr
        getWorldID(): number {
            return var1;
        },

        // 783 obf: bootstrap.bdg._nvs
        method_1756(arg0: number): void {
            var1 = arg0;
        },

        // 783 obf: bootstrap.bdg._nvu
        method_1755(): string {
            return var2;
        },

        // 783 obf: bootstrap.bdg._nvv
        method_1757(arg0: string): void {
            var2 = arg0;
        },

        // 783 obf: bootstrap.bdg._cob
        method_1754(): boolean {
            return var3;
        },

        // 783 obf: bootstrap.bdg._nvw
        method_1758() {
            const var1_2 = GameShell.method_382();
            if ((var1_2 as typeof var1_2 & { method_352: () => unknown }).method_352() !== ModeWhere.field_552) {
                if (var3) {
                    return ((var1_2 as typeof var1_2 & { method_356: () => unknown }).method_356() ? 5e4 : 12e3) + var1;
                } else {
                    return ((var1_2 as typeof var1_2 & { method_356: () => unknown }).method_356() ? 5e4 : 7e3) + var1;
                }
            } else if ((var1_2 as typeof var1_2 & { method_356: () => unknown }).method_356()) {
                return 443;
            } else {
                return 80;
            }
        },

        // 783 obf: bootstrap.bdg._bep
        method_1759(arg0: class_8): boolean {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_1755()) {
                return false;
            }
            if (var3 !== arg0.method_1754()) {
                return false;
            }
            return true;
        },

        // 783 obf: bootstrap.bdg._mua
        method_1760(): string {
            return (
                ((
                    GameShell.method_382() as {
                        method_346: () => unknown;
                        method_348: () => unknown;
                        method_350: () => unknown;
                        method_354: () => unknown;
                        method_358: () => unknown;
                    } & { method_356: () => unknown }
                ).method_356()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var4.method_1758()
            );
        },

        // 783 obf: bootstrap.bdg._nvx
        method_1761(): string {
            return (
                ((
                    GameShell.method_382() as {
                        method_346: () => unknown;
                        method_348: () => unknown;
                        method_350: () => unknown;
                        method_354: () => unknown;
                        method_358: () => unknown;
                    } & { method_356: () => unknown }
                ).method_356()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var4.method_1758()
            );
        }
    };
    return var4;
};
