import type { Packet } from '../../../bytepacking/Packet';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bzp.a
let field_4065: {
    // 858 obf: bootstrap._cnr
    relationshipManager: {
        method_1666: () => number;
        method_1663: (arg0: number) => { field_1587: string; field_1588: string; field_1601: string };
        method_1677: (arg0: string, arg1: string) => boolean;
        field_1595: number;
        method_1664: (arg0: { field_1587: string; field_1588: string; field_1601: string; temp: boolean }) => void;
        method_1676: () => void;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: { method_1678: () => void };
};

// 858 obf: bootstrap.bzp.b
// 858 obf: bootstrap.bzp
export class Ignores {
    private constructor() {}

    // 858 obf: bootstrap.bzp._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnr
        relationshipManager: {
            method_1666: () => number;
            method_1663: (arg0: number) => { field_1587: string; field_1588: string; field_1601: string };
            method_1677: (arg0: string, arg1: string) => boolean;
            field_1595: number;
            method_1664: (arg0: { field_1587: string; field_1588: string; field_1601: string; temp: boolean }) => void;
            method_1676: () => void;
        };
        // 858 obf: bootstrap._cob
        transmissionManager: { method_1678: () => void };
    }): void {
        field_4065 = arg0;
    }
}

// 858 obf: bootstrap.bih._fgg._bec
ServerProt.UPDATE_IGNORELIST.handler = (arg0, arg1: number): void => {
    const var1 = field_4065.relationshipManager;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = (var2 & 1) === 1;
        const var4 = (var2 & 2) === 2;
        const var5 = arg0.gjstr();
        const var6 = arg0.gjstr();
        const var7 = arg0.gjstr();
        let var8 = true;
        for (let var9 = 0; var9 < var1.method_1666(); var9++) {
            const var10 = var1.method_1663(var9);
            if (var3 && var1.method_1677(var6, var10.field_1587)) {
                var10.field_1587 = var5;
                var10.field_1588 = var6;
                var10.field_1601 = var7;
                var8 = false;
                break;
            } else if (var1.method_1677(var5, var10.field_1587)) {
                var10.field_1587 = var5;
                var10.field_1588 = var6;
                var10.field_1601 = var7;
                var8 = false;
                break;
            }
        }
        if (var8 && var1.method_1666() < var1.field_1595) {
            var1.method_1664({
                field_1587: var5,
                field_1588: var6,
                field_1601: var7,
                temp: var4
            });
        }
    }
    field_4065.transmissionManager.method_1678();
    var1.method_1676();
};
