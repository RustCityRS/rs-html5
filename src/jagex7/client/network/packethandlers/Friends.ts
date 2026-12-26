import { StringTools } from '../../../core/stringtools/StringTools';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.iu.b
let method_4080: (arg0: { method_1966: () => void }) => void;

// 858 obf: bootstrap.iu.a
let field_4952: {
    // 858 obf: bootstrap._cnr
    relationshipManager: {
        setPrivateChatFilter: (arg0: number) => void;
        method_1660: () => number;
        method_1657: (arg0: number) => {
            field_1587: string;
            status: number;
            field_1588: string;
            field_2107: string;
            field_1787: number;
            field_2108: number;
            field_1589: boolean;
            field_1590: boolean;
            field_2106: number;
            field_1601: string;
        };
        method_1671: () => number;
        method_1668: (arg0: number) => { field_1587: string; field_1591: number };
        method_1670: (arg0: number) => void;
        method_1669: (arg0: { field_914: number; field_1587: string; field_1591: number }) => void;
        method_1646: () => number;
        field_1592: number;
        method_1658: (arg0: {
            field_1587: string;
            field_1588: string;
            status: number;
            field_2107: string;
            field_1787: number;
            field_2108: number;
            field_1589: boolean;
            field_1590: boolean;
            field_2106: number;
            field_1601: string;
        }) => void;
        method_1673: (arg0: unknown) => void;
        field_1600: unknown;
        method_1661: () => void;
        method_1676: () => void;
        field_1599: unknown;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: { method_1678: () => void };
    // 858 obf: bootstrap._cod
    playerList: { iteratePlayers: (arg0: (arg0: { method_1966: () => unknown }) => void) => void };
};

// 858 obf: bootstrap.iu.c
// 858 obf: bootstrap.iu
export class Friends_ {
    private constructor() {}

    // 858 obf: bootstrap.iu._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnr
        relationshipManager: {
            setPrivateChatFilter: (arg0: number) => void;
            method_1660: () => number;
            method_1657: (arg0: number) => {
                field_1587: string;
                status: number;
                field_1588: string;
                field_2107: string;
                field_1787: number;
                field_2108: number;
                field_1589: boolean;
                field_1590: boolean;
                field_2106: number;
                field_1601: string;
            };
            method_1671: () => number;
            method_1668: (arg0: number) => { field_1587: string; field_1591: number };
            method_1670: (arg0: number) => void;
            method_1669: (arg0: { field_914: number; field_1587: string; field_1591: number }) => void;
            method_1646: () => number;
            field_1592: number;
            method_1658: (arg0: {
                field_1587: string;
                field_1588: string;
                status: number;
                field_2107: string;
                field_1787: number;
                field_2108: number;
                field_1589: boolean;
                field_1590: boolean;
                field_2106: number;
                field_1601: string;
            }) => void;
            method_1673: (arg0: unknown) => void;
            field_1600: unknown;
            method_1661: () => void;
            method_1676: () => void;
            field_1599: unknown;
        };
        // 858 obf: bootstrap._cob
        transmissionManager: { method_1678: () => void };
        // 858 obf: bootstrap._cod
        playerList: { iteratePlayers: (arg0: (arg0: { method_1966: () => unknown }) => void) => void };
    }): void {
        field_4952 = arg0;
    }
}

// 858 obf: bootstrap.bih._ffo._bec
ServerProt.UPDATE_FRIENDLIST.handler = (arg0, arg1: number): void => {
    const var1 = field_4952.relationshipManager;
    while (arg0.getPos() < arg1) {
        let var2 = true;
        const var3 = arg0.g1() === 1;
        const var4 = arg0.gjstr();
        const var5 = arg0.gjstr();
        const var6 = arg0.g2();
        const var7 = arg0.g1();
        const var8 = arg0.g1();
        const var9 = (var8 & 1) !== 0;
        const var10 = (var8 & 2) !== 0;
        let var11 = '';
        let var12 = -1;
        let var13 = 0;
        if (var6 > 0) {
            var11 = arg0.gjstr();
            var12 = arg0.g1();
            var13 = arg0.g4();
        }
        const var14 = arg0.gjstr();
        for (let var15 = 0; var15 < var1.method_1660(); var15++) {
            const var16 = var1.method_1657(var15);
            if (!var3 && var4 === var16.field_1587) {
                if (var6 !== var16.status) {
                    let var17 = true;
                    let var18 = 0;
                    while (var18 < var1.method_1671()) {
                        const var19 = var1.method_1668(var18);
                        if (var19.field_1587 === var4) {
                            if (var6 !== 0 && var19.field_1591 === 0) {
                                var1.method_1670(var18);
                                var17 = false;
                            } else if (var6 === 0 && var19.field_1591 !== 0) {
                                var1.method_1670(var18);
                                var17 = false;
                            }
                        }
                        var18++;
                    }
                    if (var17) {
                        var1.method_1669({
                            field_914: Date.now() / 1e3,
                            field_1587: var4,
                            field_1591: var6
                        });
                    }
                }
                var16.field_1587 = var4;
                var16.field_1588 = var5;
                var16.status = var6;
                var16.field_2107 = var11;
                var16.field_1787 = var7;
                var16.field_2108 = var12;
                var16.field_1589 = var10;
                var16.field_1590 = var9;
                var16.field_2106 = var13;
                var16.field_1601 = var14;
                var2 = false;
                break;
            } else if (StringTools.toBaseDisplayName(var5, var1.method_1646()) === StringTools.toBaseDisplayName(var16.field_1587, var1.method_1646())) {
                var16.field_1587 = var4;
                var16.field_1588 = var5;
                var2 = false;
                break;
            }
        }
        if (var2 && var1.method_1660() < var1.field_1592) {
            var1.method_1658({
                field_1587: var4,
                field_1588: var5,
                status: var6,
                field_2107: var11,
                field_1787: var7,
                field_2108: var12,
                field_1589: var10,
                field_1590: var9,
                field_2106: var13,
                field_1601: var14
            });
        }
    }
    var1.method_1673(var1.field_1600);
    field_4952.transmissionManager.method_1678();
    var1.method_1661();
    field_4952.playerList.iteratePlayers(method_4080);
    var1.method_1676();
};

// 858 obf: bootstrap.iu.b
method_4080 = (arg0): void => {
    arg0.method_1966();
};

// 858 obf: bootstrap.bih._fhd._bec
ServerProt.FRIENDLIST_LOADED.handler = (arg0, arg1): void => {
    const var1 = field_4952.relationshipManager;
    var1.method_1673(var1.field_1599);
    field_4952.transmissionManager.method_1678();
    var1.method_1676();
};

// 858 obf: bootstrap.bih._fgm._bec
ServerProt.CHAT_FILTER_SETTINGS_PRIVATECHAT.handler = (arg0, arg1): void => {
    field_4952.relationshipManager.setPrivateChatFilter(arg0.g1());
};
