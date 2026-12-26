import { GameShell } from '../../framework/baseapp/GameShell';

// 855 obf: bootstrap.mj
// 855 obf: bootstrap.mj.a
export class WorldLobbyData {
    // 855 obf: bootstrap.mj._orm
    readonly getWorldID: () => number;

    // 855 obf: bootstrap.mj._oro
    readonly method_3871: (arg0: number) => void;

    // 855 obf: bootstrap.mj._orp
    readonly method_3133;

    // 855 obf: bootstrap.mj._orq
    readonly method_3872: (arg0: unknown) => void;

    // 855 obf: bootstrap.mj._orr
    readonly method_3869;

    // 855 obf: bootstrap.mj._ort
    readonly method_3873: (arg0: unknown) => void;

    // 855 obf: bootstrap.mj._orv
    readonly method_3870;

    // 855 obf: bootstrap.mj._orw
    readonly method_3874: (arg0: unknown) => void;

    // 855 obf: bootstrap.mj._orx
    readonly method_3134;

    // 855 obf: bootstrap.mj._beu
    readonly method_1781: (arg0: WorldLobbyData) => boolean;

    // 855 obf: bootstrap.mj._noi
    readonly method_2289: () => string;

    // 855 obf: bootstrap.mj._orz
    readonly method_3875: () => string;

    // 855 obf: bootstrap.mj.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cph
        worldId: number;
        // 855 obf: bootstrap._cpj
        field_3992: unknown;
        // 855 obf: bootstrap._cpk
        field_3993: unknown;
        // 855 obf: bootstrap._cpm
        field_3994: unknown;
    }) {
        if (arg0.worldId === undefined || arg0.field_3992 === undefined || arg0.field_3993 === undefined || arg0.field_3994 === undefined) {
            throw new Error('1457 ');
        }
        let var1: number;
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;

        var1 = arg0.worldId;
        var2 = arg0.field_3992;
        var3 = arg0.field_3993;
        var4 = arg0.field_3994;

        const var5: WorldLobbyData = this;
        this.getWorldID = (): number => {
            return var1;
        };
        this.method_3871 = (arg0: number): void => {
            var1 = arg0;
        };
        this.method_3133 = () => {
            return var2;
        };
        this.method_3872 = (arg0: unknown): void => {
            var2 = arg0;
        };
        this.method_3869 = () => {
            return var3;
        };
        this.method_3873 = (arg0: unknown): void => {
            var3 = arg0;
        };
        this.method_3870 = () => {
            return var4;
        };
        this.method_3874 = (arg0: unknown): void => {
            var4 = arg0;
        };
        this.method_3134 = () => {
            const var1 = GameShell.method_307();
            if ((var1 as typeof var1 & { method_266: () => unknown }).method_266()) {
                return var4;
            } else {
                return var3;
            }
        };
        this.method_1781 = (arg0): boolean => {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_3133()) {
                return false;
            }
            if (var3 !== arg0.method_3869()) {
                return false;
            }
            if (var4 !== arg0.method_3870()) {
                return false;
            }
            return true;
        };
        this.method_2289 = (): string => {
            return (
                ((
                    GameShell.method_307() as {
                        method_256: () => unknown;
                        method_258: () => unknown;
                        method_260: () => unknown;
                        method_264: () => unknown;
                        method_268: () => unknown;
                        method_272: () => unknown;
                    } & { method_266: () => unknown }
                ).method_266()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var5.method_3134()
            );
        };
        this.method_3875 = (): string => {
            return (
                ((
                    GameShell.method_307() as {
                        method_256: () => unknown;
                        method_258: () => unknown;
                        method_260: () => unknown;
                        method_264: () => unknown;
                        method_268: () => unknown;
                        method_272: () => unknown;
                    } & { method_266: () => unknown }
                ).method_266()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var5.method_3134()
            );
        };
    }
}
