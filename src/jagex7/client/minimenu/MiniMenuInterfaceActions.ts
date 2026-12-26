import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 780 obf: bootstrap.bvs.a
let field_5848: {
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2701: () => { method_2503: (arg0: unknown, arg1: unknown) => { method_1723: unknown } };
        method_2767: () => void;
        method_2766: (arg0: { method_1723: () => unknown }, arg1: string) => void;
        method_2591: () => unknown;
        method_2712: (arg0: unknown) => void;
        method_2774: () => void;
        method_2772: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2695: () => unknown;
        method_2723: () => unknown;
        method_2724: () => unknown;
        method_2725: () => unknown;
    };
    // 780 obf: bootstrap._ob
    field_3124: { method_2779: (arg0: HookRequest) => void };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_1555: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
    };
};

// 780 obf: bootstrap.bvs.b
// 780 obf: bootstrap.bvs
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 780 obf: bootstrap.bvs._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cku
        field_3094: {
            method_2701: () => { method_2503: (arg0: unknown, arg1: unknown) => { method_1723: unknown } };
            method_2767: () => void;
            method_2766: (arg0: { method_1723: () => unknown }, arg1: string) => void;
            method_2591: () => unknown;
            method_2712: (arg0: unknown) => void;
            method_2774: () => void;
            method_2772: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2695: () => unknown;
            method_2723: () => unknown;
            method_2724: () => unknown;
            method_2725: () => unknown;
        };
        // 780 obf: bootstrap._ob
        field_3124: { method_2779: (arg0: HookRequest) => void };
        // 780 obf: bootstrap._clm
        field_2013: {
            method_1555: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_5848 = arg0;
    }
}

// 780 obf: bootstrap.bjs._cde._bce
(MiniMenuAction.field_2252 as { id: number } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {};

// 780 obf: bootstrap.bjs._mqw._bce
(
    MiniMenuAction.field_2234 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_5848.field_3094;
    const var2 = arg0.method_2798();
    const var3 = arg0.method_2803();
    const var4 = var1.method_2701().method_2503(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_2767();
    var1.method_2766(var4 as { method_1723: () => unknown }, (var4.method_1723 as () => string)() + '<col=ffffff>');
};

// 780 obf: bootstrap.bjs._mqy._bce
(
    MiniMenuAction.field_2235 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = field_5848.field_3094;
    if (var1.method_2591() === null) {
        const var2 = arg0.method_2798();
        const var3 = arg0.method_2803();
        const var4 = var1.method_2701().method_2503(var3, var2);
        var1.method_2712(var4);
        var1.method_2774();
    }
};
// 780 obf: bootstrap.bjs._mrn._bce
(
    MiniMenuAction.field_2246 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (
    MiniMenuAction.field_2253 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = arg0.method_2799();
    const var2 = arg0.method_3142();
    const var3 = arg0.method_2798();
    const var4 = arg0.method_2803();
    const var5 = field_5848.field_3094;
    const var6 = var5.method_2701().method_2503(var4, var3);
    var5.method_2772(var6, var4, var3, var1, var2);
};

// 780 obf: bootstrap.bjs._mro._bce
(
    MiniMenuAction.field_1743 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_5848.field_3094;
    if (!var1.method_2695()) {
        return;
    }
    const var2 = arg0.method_2798();
    const var3 = arg0.method_2803();
    const var4 = var1.method_2701().method_2503(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_1745: () => unknown }).method_1745();
    if (var5 !== undefined && (var5 as typeof var5 & { method_1617: () => unknown }).method_1617() !== null) {
        const var6 = var1.method_2701().method_2503(var1.method_2723(), var1.method_2724());
        if (var6 !== null) {
            const var7 = new HookRequest(
                (var5 as typeof var5 & { method_1617: () => unknown }).method_1617(),
                (var4 as typeof var4 & { method_1489: () => number }).method_1489(),
                var4,
                var6
            );
            field_5848.field_3124.method_2779(var7);
        }
    }
    const var8 = field_5848.field_2013.method_1555();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_1557(ClientProt.field_1743);
    (var9.packet as { method_339: (arg0: unknown) => void }).method_339(var2);
    (var9.packet as { method_338: (arg0: unknown) => void }).method_338(
        (var4 as typeof var4 & { method_1757: () => unknown }).method_1757()
    );
    (var9.packet as { method_338: (arg0: unknown) => void }).method_338(var1.method_2725());
    (var9.packet as { method_338: (arg0: unknown) => void }).method_338(var1.method_2724());
    (var9.packet as { method_355: (arg0: unknown) => void }).method_355(var3);
    (var9.packet as { method_355: (arg0: unknown) => void }).method_355(var1.method_2723());
    var8.method_1558(var9);
};
