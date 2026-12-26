import { ModeWhere } from '../constants/ModeWhere';
import { GameShell } from '../framework/baseapp/GameShell';

// 822 obf: bootstrap.bsi
// 822 obf: bootstrap.bsi.a
export class class_58 {
    // 822 obf: bootstrap.bsi._okr
    readonly getWorldID: () => number;

    // 822 obf: bootstrap.bsi._oks
    readonly method_2081: (arg0: number) => void;

    // 822 obf: bootstrap.bsi._oku
    readonly method_2080;

    // 822 obf: bootstrap.bsi._okv
    readonly method_2082: (arg0: unknown) => void;

    // 822 obf: bootstrap.bsi._cpt
    readonly method_2079: () => boolean;

    // 822 obf: bootstrap.bsi._okw
    readonly method_2083: () => number;

    // 822 obf: bootstrap.bsi._bfd
    readonly method_1124: (arg0: class_58) => boolean;

    // 822 obf: bootstrap.bsi._nji
    readonly method_2084: () => string;

    // 822 obf: bootstrap.bsi._okx
    readonly method_2085: () => string;

    // 822 obf: bootstrap.bsi.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cpq
        worldId: number;
        // 822 obf: bootstrap._cpr
        field_2355: unknown;
        // 822 obf: bootstrap._cpt
        method_2079: boolean;
    }) {
        if (arg0.worldId === undefined || arg0.field_2355 === undefined || arg0.method_2079 === undefined) {
            throw new Error('1398 ');
        }
        let var1: number;
        let var2: unknown;
        let var3 = false;

        var1 = arg0.worldId;
        var2 = arg0.field_2355;
        var3 = arg0.method_2079;

        const var4: class_58 = this;
        this.getWorldID = (): number => {
            return var1;
        };
        this.method_2081 = (arg0: number): void => {
            var1 = arg0;
        };
        this.method_2080 = () => {
            return var2;
        };
        this.method_2082 = (arg0: unknown): void => {
            var2 = arg0;
        };
        this.method_2079 = (): boolean => {
            return var3;
        };
        this.method_2083 = () => {
            const var1_2 = GameShell.method_1013();
            if ((var1_2 as typeof var1_2 & { method_974: () => unknown }).method_974() !== ModeWhere.field_1298) {
                if (var3) {
                    return ((var1_2 as typeof var1_2 & { method_978: () => unknown }).method_978() ? 5e4 : 12e3) + var1;
                } else {
                    return ((var1_2 as typeof var1_2 & { method_978: () => unknown }).method_978() ? 5e4 : 7e3) + var1;
                }
            } else if ((var1_2 as typeof var1_2 & { method_978: () => unknown }).method_978()) {
                return 443;
            } else {
                return 80;
            }
        };
        this.method_1124 = (arg0): boolean => {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_2080()) {
                return false;
            }
            if (var3 !== arg0.method_2079()) {
                return false;
            }
            return true;
        };
        this.method_2084 = (): string => {
            return (
                ((
                    GameShell.method_1013() as {
                        method_968: () => unknown;
                        method_970: () => unknown;
                        method_972: () => unknown;
                        method_976: () => unknown;
                        method_980: () => unknown;
                        method_984: () => unknown;
                    } & { method_978: () => unknown }
                ).method_978()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var4.method_2083()
            );
        };
        this.method_2085 = (): string => {
            return (
                ((
                    GameShell.method_1013() as {
                        method_968: () => unknown;
                        method_970: () => unknown;
                        method_972: () => unknown;
                        method_976: () => unknown;
                        method_980: () => unknown;
                        method_984: () => unknown;
                    } & { method_978: () => unknown }
                ).method_978()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var4.method_2083()
            );
        };
    }
}
