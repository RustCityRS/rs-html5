import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 855 obf: bootstrap.zg.a
let field_5200: {
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_1246: () => { method_1247: (arg0: unknown, arg1: unknown) => { method_1248: unknown } };
        method_1249: () => void;
        method_1250: (arg0: { method_1248: () => unknown }, arg1: string) => void;
        method_1251: () => unknown;
        method_1252: (arg0: unknown) => void;
        method_1253: () => void;
        method_1254: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_1163: () => unknown;
        method_1162: () => unknown;
        method_1161: () => unknown;
        method_1160: () => unknown;
    };
    // 855 obf: bootstrap._om
    field_1584: { method_1255: (arg0: HookRequest) => void };
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
    };
};

// 855 obf: bootstrap.zg.b
// 855 obf: bootstrap.zg
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 855 obf: bootstrap.zg._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._coj
        interfaceManager: {
            method_1246: () => { method_1247: (arg0: unknown, arg1: unknown) => { method_1248: unknown } };
            method_1249: () => void;
            method_1250: (arg0: { method_1248: () => unknown }, arg1: string) => void;
            method_1251: () => unknown;
            method_1252: (arg0: unknown) => void;
            method_1253: () => void;
            method_1254: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_1163: () => unknown;
            method_1162: () => unknown;
            method_1161: () => unknown;
            method_1160: () => unknown;
        };
        // 855 obf: bootstrap._om
        field_1584: { method_1255: (arg0: HookRequest) => void };
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_5200 = arg0;
    }
}

// 855 obf: bootstrap.bgz._ccx._bbz
MiniMenuAction.field_1135.execute = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bgz._nkn._bbz
MiniMenuAction.field_1361.execute = (arg0) => {
    const var1 = field_5200.interfaceManager;
    const var2 = arg0.method_1133();
    const var3 = arg0.method_1134();
    const var4 = var1.method_1246().method_1247(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_1249();
    var1.method_1250(var4 as { method_1248: () => unknown }, (var4.method_1248 as () => string)() + '<col=ffffff>');
};

// 855 obf: bootstrap.bgz._nko._bbz
MiniMenuAction.field_1362.execute = (arg0): void => {
    const var1 = field_5200.interfaceManager;
    if (var1.method_1251() === null) {
        const var2 = arg0.method_1133();
        const var3 = arg0.method_1134();
        const var4 = var1.method_1246().method_1247(var3, var2);
        var1.method_1252(var4);
        var1.method_1253();
    }
};
// 855 obf: bootstrap.bgz._nle._bbz
MiniMenuAction.field_1373.execute = MiniMenuAction.field_1381.execute = (arg0): void => {
    const var1 = arg0.method_1132();
    const var2 = arg0.method_1127();
    const var3 = arg0.method_1133();
    const var4 = arg0.method_1134();
    const var5 = field_5200.interfaceManager;
    const var6 = var5.method_1246().method_1247(var4, var3);
    var5.method_1254(var6, var4, var3, var1, var2);
};

// 855 obf: bootstrap.bgz._nlf._bbz
MiniMenuAction.field_1374.execute = (arg0) => {
    const var1 = field_5200.interfaceManager;
    if (!var1.method_1163()) {
        return;
    }
    const var2 = arg0.method_1133();
    const var3 = arg0.method_1134();
    const var4 = var1.method_1246().method_1247(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_1257: () => unknown }).method_1257();
    if (var5 !== undefined && (var5 as typeof var5 & { method_1258: () => unknown }).method_1258() !== null) {
        const var6 = var1.method_1246().method_1247(var1.method_1162(), var1.method_1161());
        if (var6 !== null) {
            const var7 = HookRequest(
                (var5 as typeof var5 & { method_1258: () => unknown }).method_1258(),
                (var4 as typeof var4 & { method_1245: () => number }).method_1245(),
                var4,
                var6
            );
            field_5200.field_1584.method_1255(var7);
        }
    }
    const var8 = field_5200.field_1579.method_1256();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_1157(ClientProt.field_1374);
    (var9.packet as { method_703: (arg0: unknown) => void }).method_703(var1.method_1162());
    (var9.packet as { method_178: (arg0: unknown) => void }).method_178(
        (var4 as typeof var4 & { method_1259: () => unknown }).method_1259()
    );
    (var9.packet as { method_685: (arg0: unknown) => void }).method_685(var1.method_1160());
    (var9.packet as { method_684: (arg0: unknown) => void }).method_684(var2);
    (var9.packet as { method_178: (arg0: unknown) => void }).method_178(var1.method_1161());
    (var9.packet as { method_703: (arg0: unknown) => void }).method_703(var3);
    var8.method_1156(var9);
};
