import { GameShell } from '../../framework/baseapp/GameShell';

// 854 obf: bootstrap.wo
// 854 obf: bootstrap.wo.a
export class WorldLobbyData {
    // 854 obf: bootstrap.wo._oqb
    readonly getWorldID: () => number;

    // 854 obf: bootstrap.wo._oqd
    readonly method_2292: (arg0: number) => void;

    // 854 obf: bootstrap.wo._oqf
    readonly method_2289;

    // 854 obf: bootstrap.wo._oqh
    readonly method_2293: (arg0: unknown) => void;

    // 854 obf: bootstrap.wo._oqi
    readonly method_2290;

    // 854 obf: bootstrap.wo._oqk
    readonly method_2294: (arg0: unknown) => void;

    // 854 obf: bootstrap.wo._oql
    readonly method_2291;

    // 854 obf: bootstrap.wo._oqn
    readonly method_2295: (arg0: unknown) => void;

    // 854 obf: bootstrap.wo._oqp
    readonly method_2296;

    // 854 obf: bootstrap.wo._bew
    readonly method_1494: (arg0: WorldLobbyData) => boolean;

    // 854 obf: bootstrap.wo._noi
    readonly method_2297: () => string;

    // 854 obf: bootstrap.wo._oqr
    readonly method_2298: () => string;

    // 854 obf: bootstrap.wo.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._cpz
        worldId: number;
        // 854 obf: bootstrap._cqb
        field_2721: unknown;
        // 854 obf: bootstrap._cqd
        field_2722: unknown;
        // 854 obf: bootstrap._cqe
        field_2723: unknown;
    }) {
        if (arg0.worldId === undefined || arg0.field_2721 === undefined || arg0.field_2722 === undefined || arg0.field_2723 === undefined) {
            throw new Error('1666 ');
        }
        let var1: number;
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;

        var1 = arg0.worldId;
        var2 = arg0.field_2721;
        var3 = arg0.field_2722;
        var4 = arg0.field_2723;

        const var5: WorldLobbyData = this;
        this.getWorldID = (): number => {
            return var1;
        };
        this.method_2292 = (arg0: number): void => {
            var1 = arg0;
        };
        this.method_2289 = () => {
            return var2;
        };
        this.method_2293 = (arg0: unknown): void => {
            var2 = arg0;
        };
        this.method_2290 = () => {
            return var3;
        };
        this.method_2294 = (arg0: unknown): void => {
            var3 = arg0;
        };
        this.method_2291 = () => {
            return var4;
        };
        this.method_2295 = (arg0: unknown): void => {
            var4 = arg0;
        };
        this.method_2296 = () => {
            const var1 = GameShell.method_1219();
            if ((var1 as typeof var1 & { method_1194: () => unknown }).method_1194()) {
                return var4;
            } else {
                return var3;
            }
        };
        this.method_1494 = (arg0): boolean => {
            if (var1 !== arg0.getWorldID()) {
                return false;
            }
            if (var2 !== arg0.method_2289()) {
                return false;
            }
            if (var3 !== arg0.method_2290()) {
                return false;
            }
            if (var4 !== arg0.method_2291()) {
                return false;
            }
            return true;
        };
        this.method_2297 = (): string => {
            return (
                ((
                    GameShell.method_1219() as {
                        method_1184: () => unknown;
                        method_1186: () => unknown;
                        method_1188: () => unknown;
                        method_1192: () => unknown;
                        method_1196: () => unknown;
                        method_1200: () => unknown;
                    } & { method_1194: () => unknown }
                ).method_1194()
                    ? 'https://'
                    : 'http://') +
                var2 +
                ':' +
                var5.method_2296()
            );
        };
        this.method_2298 = (): string => {
            return (
                ((
                    GameShell.method_1219() as {
                        method_1184: () => unknown;
                        method_1186: () => unknown;
                        method_1188: () => unknown;
                        method_1192: () => unknown;
                        method_1196: () => unknown;
                        method_1200: () => unknown;
                    } & { method_1194: () => unknown }
                ).method_1194()
                    ? 'wss://'
                    : 'ws://') +
                var2 +
                ':' +
                var5.method_2296()
            );
        };
    }
}
