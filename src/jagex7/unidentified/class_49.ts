import { ModeWhere } from '../constants/ModeWhere';
import { GameShell } from '../framework/baseapp/GameShell';

// 789 obf: bootstrap.bkl
export interface class_49 {
    // 789 obf: bootstrap.bkl._ode
    getWorldID: () => number;

    // 789 obf: bootstrap.bkl._odg
    method_2207: (arg0: number) => void;

    // 789 obf: bootstrap.bkl._odh
    method_2206: () => string;

    // 789 obf: bootstrap.bkl._odj
    method_2208: (arg0: string) => void;

    // 789 obf: bootstrap.bkl._cph
    method_2205: () => boolean;

    // 789 obf: bootstrap.bkl._odk
    method_2209: () => number;

    // 789 obf: bootstrap.bkl._bek
    method_41: (arg0: class_49) => boolean;

    // 789 obf: bootstrap.bkl._nbx
    method_2210: () => string;

    // 789 obf: bootstrap.bkl._odl
    method_2211: () => string;
}

// 789 obf: bootstrap.bkl.a
// 789 obf: bootstrap.bkl
export const class_49 = (arg0: {
    // 789 obf: bootstrap._cpd
    worldId: number;
    // 789 obf: bootstrap._cpf
    field_2441: string;
    // 789 obf: bootstrap._cph
    method_2205: boolean;
}) => {
    let var1: number;

    let var2: string;

    let var3 = false;

    if (arg0.worldId !== undefined && arg0.field_2441 !== undefined && arg0.method_2205 !== undefined) {
        var1 = arg0.worldId;
        var2 = arg0.field_2441;
        var3 = arg0.method_2205;
    } else {
        throw new Error('1088 ');
    }

    const var4: class_49 = {
        // 789 obf: bootstrap.bkl._ode
        getWorldID(): number {
            return var1;
        },

        // 789 obf: bootstrap.bkl._odg
        method_2207(arg0: number): void {
            var1 = arg0;
        },

        // 789 obf: bootstrap.bkl._odh
        method_2206(): string {
            return var2;
        },

        // 789 obf: bootstrap.bkl._odj
        method_2208(arg0: string): void {
            var2 = arg0;
        },

        // 789 obf: bootstrap.bkl._cph
        method_2205(): boolean {
            return var3;
        },

        // 789 obf: bootstrap.bkl._odk
        method_2209() {
            const var1_2 = GameShell.method_962();
            if ((var1_2 as typeof var1_2 & { method_840: () => unknown }).method_840() !== ModeWhere.field_1174) {
                if (var3) {
                    return ((var1_2 as typeof var1_2 & { method_844: () => unknown }).method_844() ? 5e4 : 12e3) + var1;
                } else {
                    return ((var1_2 as typeof var1_2 & { method_844: () => unknown }).method_844() ? 5e4 : 7e3) + var1;
                }
            } else if ((var1_2 as typeof var1_2 & { method_844: () => unknown }).method_844()) {
                return 443;
            } else {
                return 80;
            }
        },

        // 789 obf: bootstrap.bkl._bek
        method_41(arg0: class_49): boolean {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_2206()) {
                return false;
            }
            if (var3 !== arg0.method_2205()) {
                return false;
            }
            return true;
        },

        // 789 obf: bootstrap.bkl._nbx
        method_2210(): string {
            return (
                ((
                    GameShell.method_962() as {
                        method_834: () => unknown;
                        method_836: () => unknown;
                        method_838: () => unknown;
                        method_842: () => unknown;
                        method_846: () => unknown;
                        method_850: () => unknown;
                    } & { method_844: () => unknown }
                ).method_844()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var4.method_2209()
            );
        },

        // 789 obf: bootstrap.bkl._odl
        method_2211(): string {
            return (
                ((
                    GameShell.method_962() as {
                        method_834: () => unknown;
                        method_836: () => unknown;
                        method_838: () => unknown;
                        method_842: () => unknown;
                        method_846: () => unknown;
                        method_850: () => unknown;
                    } & { method_844: () => unknown }
                ).method_844()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var4.method_2209()
            );
        }
    };
    return var4;
};
