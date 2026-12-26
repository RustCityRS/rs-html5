import { ModeWhere } from '../constants/ModeWhere';
import { GameShell } from '../framework/baseapp/GameShell';

// 831 obf: bootstrap.bhl
// 831 obf: bootstrap.bhl.a
export class class_21 {
    // 831 obf: bootstrap.bhl._ore
    readonly getWorldID: () => number;

    // 831 obf: bootstrap.bhl._orf
    readonly method_3674: (arg0: number) => void;

    // 831 obf: bootstrap.bhl._org
    readonly method_3182;

    // 831 obf: bootstrap.bhl._ori
    readonly method_3675: (arg0: unknown) => void;

    // 831 obf: bootstrap.bhl._cqp
    readonly method_3673: () => boolean;

    // 831 obf: bootstrap.bhl._ork
    readonly method_3183: () => number;

    // 831 obf: bootstrap.bhl._bfu
    readonly method_336: (arg0: class_21) => boolean;

    // 831 obf: bootstrap.bhl._npn
    readonly method_2568: () => string;

    // 831 obf: bootstrap.bhl._orl
    readonly method_3676: () => string;

    // 831 obf: bootstrap.bhl.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cql
        worldId: number;
        // 831 obf: bootstrap._cqn
        field_4061: unknown;
        // 831 obf: bootstrap._cqp
        method_3673: boolean;
    }) {
        if (arg0.worldId === undefined || arg0.field_4061 === undefined || arg0.method_3673 === undefined) {
            throw new Error('661 ');
        }
        let var1: number;
        let var2: unknown;
        let var3 = false;

        var1 = arg0.worldId;
        var2 = arg0.field_4061;
        var3 = arg0.method_3673;

        const var4: class_21 = this;
        this.getWorldID = (): number => {
            return var1;
        };
        this.method_3674 = (arg0: number): void => {
            var1 = arg0;
        };
        this.method_3182 = () => {
            return var2;
        };
        this.method_3675 = (arg0: unknown): void => {
            var2 = arg0;
        };
        this.method_3673 = (): boolean => {
            return var3;
        };
        this.method_3183 = () => {
            const var1_2 = GameShell.method_138();
            if ((var1_2 as typeof var1_2 & { method_76: () => unknown }).method_76() !== ModeWhere.field_368) {
                if (var3) {
                    return ((var1_2 as typeof var1_2 & { method_80: () => unknown }).method_80() ? 5e4 : 12e3) + var1;
                } else {
                    return ((var1_2 as typeof var1_2 & { method_80: () => unknown }).method_80() ? 5e4 : 7e3) + var1;
                }
            } else if ((var1_2 as typeof var1_2 & { method_80: () => unknown }).method_80()) {
                return 443;
            } else {
                return 80;
            }
        };
        this.method_336 = (arg0): boolean => {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_3182()) {
                return false;
            }
            if (var3 !== arg0.method_3673()) {
                return false;
            }
            return true;
        };
        this.method_2568 = (): string => {
            return (
                ((
                    GameShell.method_138() as {
                        method_70: () => unknown;
                        method_72: () => unknown;
                        method_74: () => unknown;
                        method_78: () => unknown;
                        method_82: () => unknown;
                        method_86: () => unknown;
                    } & { method_80: () => unknown }
                ).method_80()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var4.method_3183()
            );
        };
        this.method_3676 = (): string => {
            return (
                ((
                    GameShell.method_138() as {
                        method_70: () => unknown;
                        method_72: () => unknown;
                        method_74: () => unknown;
                        method_78: () => unknown;
                        method_82: () => unknown;
                        method_86: () => unknown;
                    } & { method_80: () => unknown }
                ).method_80()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var4.method_3183()
            );
        };
    }
}
