import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 822 obf: bootstrap.bpo.a
let field_6421: {
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_1806: () => { method_3218: (arg0: unknown, arg1: unknown) => { method_2822: unknown } };
        method_3359: () => void;
        method_3358: (arg0: { method_2822: () => unknown }, arg1: string) => void;
        method_3307: () => unknown;
        method_3321: (arg0: unknown) => void;
        method_3366: () => void;
        method_3364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2996: () => unknown;
        method_2994: () => unknown;
        method_2993: () => unknown;
        method_2995: () => unknown;
    };
    // 822 obf: bootstrap._og
    field_1654: { method_3313: (arg0: HookRequest) => void };
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2343: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
    };
};

// 822 obf: bootstrap.bpo.b
// 822 obf: bootstrap.bpo
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 822 obf: bootstrap.bpo._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._coy
        interfaceManager: {
            method_1806: () => { method_3218: (arg0: unknown, arg1: unknown) => { method_2822: unknown } };
            method_3359: () => void;
            method_3358: (arg0: { method_2822: () => unknown }, arg1: string) => void;
            method_3307: () => unknown;
            method_3321: (arg0: unknown) => void;
            method_3366: () => void;
            method_3364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2996: () => unknown;
            method_2994: () => unknown;
            method_2993: () => unknown;
            method_2995: () => unknown;
        };
        // 822 obf: bootstrap._og
        field_1654: { method_3313: (arg0: HookRequest) => void };
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2343: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_6421 = arg0;
    }
}

// 822 obf: bootstrap.bhj._ccw._bcg
MiniMenuAction.field_2361.execute = (arg0?: unknown): void => {};

// 822 obf: bootstrap.bhj._neu._bcg
MiniMenuAction.field_3286.execute = (arg0) => {
    const var1 = field_6421.interfaceManager;
    const var2 = arg0.method_3000();
    const var3 = arg0.method_3005();
    const var4 = var1.method_1806().method_3218(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_3359();
    var1.method_3358(var4 as { method_2822: () => unknown }, (var4.method_2822 as () => string)() + '<col=ffffff>');
};

// 822 obf: bootstrap.bhj._ney._bcg
MiniMenuAction.field_3287.execute = (arg0): void => {
    const var1 = field_6421.interfaceManager;
    if (var1.method_3307() === null) {
        const var2 = arg0.method_3000();
        const var3 = arg0.method_3005();
        const var4 = var1.method_1806().method_3218(var3, var2);
        var1.method_3321(var4);
        var1.method_3366();
    }
};
// 822 obf: bootstrap.bhj._nfp._bcg
MiniMenuAction.field_3298.execute = MiniMenuAction.field_3304.execute = (arg0): void => {
    const var1 = arg0.method_3001();
    const var2 = arg0.method_3648();
    const var3 = arg0.method_3000();
    const var4 = arg0.method_3005();
    const var5 = field_6421.interfaceManager;
    const var6 = var5.method_1806().method_3218(var4, var3);
    var5.method_3364(var6, var4, var3, var1, var2);
};

// 822 obf: bootstrap.bhj._nfr._bcg
MiniMenuAction.field_1916.execute = (arg0) => {
    const var1 = field_6421.interfaceManager;
    if (!var1.method_2996()) {
        return;
    }
    const var2 = arg0.method_3000();
    const var3 = arg0.method_3005();
    const var4 = var1.method_1806().method_3218(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_2844: () => unknown }).method_2844();
    if (var5 !== undefined && (var5 as typeof var5 & { method_2731: () => unknown }).method_2731() !== null) {
        const var6 = var1.method_1806().method_3218(var1.method_2994(), var1.method_2993());
        if (var6 !== null) {
            const var7 = new HookRequest(
                (var5 as typeof var5 & { method_2731: () => unknown }).method_2731(),
                (var4 as typeof var4 & { method_2412: () => number }).method_2412(),
                var4,
                var6
            );
            field_6421.field_1654.method_3313(var7);
        }
    }
    const var8 = field_6421.field_2356.method_2343();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_2087(ClientProt.field_1916);
    (var9.packet as { method_863: (arg0: unknown) => void }).method_863(var1.method_2995());
    (var9.packet as { method_863: (arg0: unknown) => void }).method_863(
        (var4 as typeof var4 & { method_2857: () => unknown }).method_2857()
    );
    (var9.packet as { method_863: (arg0: unknown) => void }).method_863(var2);
    (var9.packet as { method_862: (arg0: unknown) => void }).method_862(var1.method_2993());
    (var9.packet as { method_120: (arg0: unknown) => void }).method_120(var1.method_2994());
    (var9.packet as { method_882: (arg0: unknown) => void }).method_882(var3);
    var8.method_2088(var9);
};
