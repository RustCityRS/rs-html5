import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { MiniMenu } from './MiniMenu';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { MiniMenuAction } from './MiniMenuAction';

// 855 obf: bootstrap.uq.n
let method_4452: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 855 obf: bootstrap._eem
    packet: Packet;
} | null;
// 855 obf: bootstrap.uq.m
let method_4453: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 855 obf: bootstrap.uq.d
let method_4454: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 855 obf: bootstrap.uq.j
let method_4455: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 855 obf: bootstrap.uq.i
let method_4456: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 855 obf: bootstrap.uq.g
let method_4457: (arg0: unknown) => void;
// 855 obf: bootstrap.uq.a
let method_4458: (
    arg0: { method_1166: () => string },
    arg1: {
        // 855 obf: bootstrap._ntb
        field_1585: string;
    }
) => boolean;
// 855 obf: bootstrap.uq.c
let method_4459: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 855 obf: bootstrap.uq.k
let field_5180: {
    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } }
        | { method_1152: () => number }
        | { method_1153: () => unknown };
    // 855 obf: bootstrap._cny
    field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1155: () =>
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void };
    };
    // 855 obf: bootstrap._cno
    field_1580: typeof MinimapOverlay;
    // 855 obf: bootstrap._cmp
    field_1581: { method_1159: (arg0: boolean) => void };
    // 855 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._cmw
    field_1583: {
        method_1165: (
            arg0: (
                arg0: { method_1166: () => unknown },
                arg1: {
                    // 855 obf: bootstrap._ntb
                    field_1585: string;
                }
            ) => boolean,
            arg1: {
                // 855 obf: bootstrap._ntb
                field_1585: string;
            }
        ) => { method_1153: () => unknown };
        method_1150: (arg0: unknown) => { method_229: (arg0: Float32Array) => void };
    };
    // 855 obf: bootstrap._om
    field_1584: { method_1167: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 855 obf: bootstrap.uq.h
const field_5181 = new Float32Array(3);

// 855 obf: bootstrap.bgz._nkm._bbz
MiniMenuAction.field_1360.execute = (arg0): void => {
    const var1 = (
        field_5180.method_1149() as (
            | { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } }
            | { method_1152: () => number }
            | { method_1153: () => unknown }
        ) & { method_1150: () => unknown }
    ).method_1150();
    if (var1 !== undefined) {
        if ((field_5180.method_1149() as (| { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } } | { method_1152: () => number } | { method_1153: () => unknown }) & { method_1152: () => number }).method_1152() > 0 && Keyboard.method_284() && Keyboard.method_282()) {
            field_5180.field_1578.method_1154(
                (var1 as typeof var1 & { method_1151: () => unknown }).method_1151(),
                arg0.method_1133(),
                arg0.method_1134()
            );
        } else {
            const var2 = method_4452(arg0.method_1133(), arg0.method_1134(), arg0.method_1132());
            if (arg0.method_1132() === 1) {
                var2!.packet.method_179(-1);
                var2!.packet.method_179(-1);
                var2!.packet.method_178(0);
                var2!.packet.method_179(57);
                var2!.packet.method_179(0);
                var2!.packet.method_179(0);
                var2!.packet.method_179(89);
                (var1 as typeof var1 & { method_229: (arg0: Float32Array<ArrayBuffer>) => void }).method_229(field_5181);
                var2!.packet.method_178(field_5181[0]);
                var2!.packet.method_178(field_5181[1]);
                var2!.packet.method_179(63);
            }
            (
                field_5180.field_1579.method_1155() as (
                    | { method_1156: (arg0: { packet: unknown } | null) => void }
                    | { method_1157: (arg0: unknown) => unknown }
                    | { method_1157: (arg0: unknown) => { packet: unknown } }
                    | { method_1156: (arg0: { packet: unknown }) => void }
                ) & {
                    method_1156: (
                        arg0: {
                            // 855 obf: bootstrap._eem
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_1156(var2);
        }
    }
};

// 855 obf: bootstrap.uq.n
method_4452 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 855 obf: bootstrap._eem
        packet: Packet;
    } | null = null;
    const var2 = field_5180.field_1579.method_1155();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_1157: (arg0: { field_1435: number; field_1436: number }) => {
                    // 855 obf: bootstrap._eem
                    packet: Packet;
                } | null;
            }
        ).method_1157(ClientProt.field_1522);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_1157: (arg0: { field_1435: number; field_1436: number }) => {
                    // 855 obf: bootstrap._eem
                    packet: Packet;
                } | null;
            }
        ).method_1157(ClientProt.field_1512);
    }

    var1!.packet.method_685(arg1);
    var1!.packet.method_685(arg0);
    var1!.packet.method_179(Keyboard.method_284() ? 1 : 0);
    field_5180.field_1580.method_1158(arg0 * MapConstants.field_1418, arg1 * MapConstants.field_1418, false);
    field_5180.field_1581.method_1159(false);
    return var1;
};

// 855 obf: bootstrap.bgz._cfx._bbz
MiniMenuAction.field_1342.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1473, arg0);
};

// 855 obf: bootstrap.bgz._cfz._bbz
MiniMenuAction.field_1343.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1474, arg0);
};

// 855 obf: bootstrap.bgz._cga._bbz
MiniMenuAction.field_1344.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1475, arg0);
};

// 855 obf: bootstrap.bgz._cgb._bbz
MiniMenuAction.field_1345.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1476, arg0);
};

// 855 obf: bootstrap.bgz._cgc._bbz
MiniMenuAction.field_1377.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1477, arg0);
};

// 855 obf: bootstrap.bgz._cge._bbz
MiniMenuAction.field_1378.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1478, arg0);
};

// 855 obf: bootstrap.bgz._nkg._bbz
MiniMenuAction.field_1341.execute = (arg0: MiniMenuEntry): void => {
    method_4453(ClientProt.field_1479, arg0);
};

// 855 obf: bootstrap.uq.m
method_4453 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5180.field_1579.method_1155();
    const var2 = (var1 as typeof var1 & { method_1157: (arg0: unknown) => unknown }).method_1157(arg0);
    if (arg0 === ClientProt.field_1479) {
        (var2 as { packet: { method_702: (arg0: unknown) => void } }).packet.method_702(arg1.method_1132());
        (var2 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(arg1.method_1134());
        (var2 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(field_5180.interfaceManager.method_1160());
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(field_5180.interfaceManager.method_1161());
        (var2 as { packet: { method_676: (arg0: number) => void } }).packet.method_676(Keyboard.method_284() ? 1 : 0);
        (var2 as { packet: { method_703: (arg0: unknown) => void } }).packet.method_703(field_5180.interfaceManager.method_1162());
        (var2 as { packet: { method_684: (arg0: unknown) => void } }).packet.method_684(arg1.method_1133());
    } else {
        (var2 as { packet: { method_188: (arg0: unknown) => void } }).packet.method_188(arg1.method_1132());
        (var2 as { packet: { method_675: (arg0: number) => void } }).packet.method_675(Keyboard.method_284() ? 1 : 0);
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(arg1.method_1133());
        (var2 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(arg1.method_1134());
    }
    (
        field_5180.field_1579.method_1155() as (
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void }
        ) & { method_1156: (arg0: unknown) => void }
    ).method_1156(var2);
    field_5180.field_1580.method_1158(arg1.method_1133() * MapConstants.field_1418, arg1.method_1134() * MapConstants.field_1418, false);
    field_5180.field_1581.method_1159(false);
};
// 855 obf: bootstrap.bgz._cfo._bbz
MiniMenuAction.field_1347.execute = MiniMenuAction.field_1387.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1466, arg0);
};
// 855 obf: bootstrap.bgz._cfp._bbz
MiniMenuAction.field_1348.execute = MiniMenuAction.field_1388.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1467, arg0);
};
// 855 obf: bootstrap.bgz._cfq._bbz
MiniMenuAction.field_1349.execute = MiniMenuAction.field_1389.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1468, arg0);
};
// 855 obf: bootstrap.bgz._cfs._bbz
MiniMenuAction.field_1350.execute = MiniMenuAction.field_1390.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1469, arg0);
};
// 855 obf: bootstrap.bgz._cfu._bbz
MiniMenuAction.field_1351.execute = MiniMenuAction.field_1391.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1470, arg0);
};
// 855 obf: bootstrap.bgz._cfv._bbz
MiniMenuAction.field_1379.execute = MiniMenuAction.field_1392.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1471, arg0);
};

// 855 obf: bootstrap.bgz._nkh._bbz
MiniMenuAction.field_1346.execute = (arg0: MiniMenuEntry): void => {
    method_4454(ClientProt.field_1472, arg0);
};

// 855 obf: bootstrap.uq.d
method_4454 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5180.field_1579.method_1155();
    const var2 = (var1 as typeof var1 & { method_1157: (arg0: unknown) => unknown }).method_1157(arg0);
    if (arg0 === ClientProt.field_1472) {
        (var2 as { packet: { method_674: (arg0: number) => void } }).packet.method_674(Keyboard.method_284() ? 1 : 0);
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(arg1.method_1132());
        (var2 as { packet: { method_703: (arg0: unknown) => void } }).packet.method_703(field_5180.interfaceManager.method_1162());
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(field_5180.interfaceManager.method_1160());
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(field_5180.interfaceManager.method_1161());
    } else {
        (var2 as { packet: { method_674: (arg0: number) => void } }).packet.method_674(Keyboard.method_284() ? 1 : 0);
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(arg1.method_1132());
    }
    (
        field_5180.field_1579.method_1155() as (
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void }
        ) & { method_1156: (arg0: unknown) => void }
    ).method_1156(var2);
    field_5180.field_1580.method_1158(arg1.method_1133() * MapConstants.field_1418, arg1.method_1134() * MapConstants.field_1418, false);
    field_5180.field_1581.method_1159(false);
};

// 855 obf: bootstrap.bgz._cgf._bbz
MiniMenuAction.field_1355.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1459, arg0);
};

// 855 obf: bootstrap.bgz._cgh._bbz
MiniMenuAction.field_1356.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1460, arg0);
};

// 855 obf: bootstrap.bgz._cgj._bbz
MiniMenuAction.field_1357.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1461, arg0);
};

// 855 obf: bootstrap.bgz._cgk._bbz
MiniMenuAction.field_1358.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1462, arg0);
};

// 855 obf: bootstrap.bgz._cgl._bbz
MiniMenuAction.field_1359.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1463, arg0);
};

// 855 obf: bootstrap.bgz._cgn._bbz
MiniMenuAction.field_1380.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1464, arg0);
};

// 855 obf: bootstrap.bgz._nkk._bbz
MiniMenuAction.field_1354.execute = (arg0: MiniMenuEntry): void => {
    method_4455(ClientProt.field_1465, arg0);
};

// 855 obf: bootstrap.uq.j
method_4455 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5180.field_1579.method_1155();
    const var2 = (var1 as typeof var1 & { method_1157: (arg0: unknown) => unknown }).method_1157(arg0);
    if (arg0 === ClientProt.field_1465) {
        (var2 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(field_5180.interfaceManager.method_1160());
        (var2 as { packet: { method_703: (arg0: unknown) => void } }).packet.method_703(field_5180.interfaceManager.method_1162());
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(arg1.method_1133());
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(arg1.method_1132());
        (var2 as { packet: { method_178: (arg0: unknown) => void } }).packet.method_178(arg1.method_1134());
        (var2 as { packet: { method_179: (arg0: number) => void } }).packet.method_179(
            (field_5180.field_1582.isOpen() ? 2 : 0) | (Keyboard.method_284() ? 1 : 0)
        );
        (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(field_5180.interfaceManager.method_1161());
    } else {
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(arg1.method_1134());
        (var2 as { packet: { method_684: (arg0: unknown) => void } }).packet.method_684(arg1.method_1133());
        (var2 as { packet: { method_676: (arg0: number) => void } }).packet.method_676(
            (field_5180.field_1582.isOpen() ? 2 : 0) | (Keyboard.method_284() ? 1 : 0)
        );
        (var2 as { packet: { method_683: (arg0: unknown) => void } }).packet.method_683(arg1.method_1132());
    }
    (
        field_5180.field_1579.method_1155() as (
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void }
        ) & { method_1156: (arg0: unknown) => void }
    ).method_1156(var2);
    field_5180.field_1580.method_1158(arg1.method_1133() * MapConstants.field_1418, arg1.method_1134() * MapConstants.field_1418, false);
    field_5180.field_1581.method_1159(false);
};

// 855 obf: bootstrap.bgz._nkq._bbz
MiniMenuAction.field_1363.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1480, arg0);
};

// 855 obf: bootstrap.bgz._nks._bbz
MiniMenuAction.field_1364.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1481, arg0);
};

// 855 obf: bootstrap.bgz._nkt._bbz
MiniMenuAction.field_1365.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1482, arg0);
};

// 855 obf: bootstrap.bgz._nku._bbz
MiniMenuAction.field_1366.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1483, arg0);
};

// 855 obf: bootstrap.bgz._nkw._bbz
MiniMenuAction.field_1367.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1484, arg0);
};

// 855 obf: bootstrap.bgz._nky._bbz
MiniMenuAction.field_1368.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1485, arg0);
};

// 855 obf: bootstrap.bgz._nkz._bbz
MiniMenuAction.field_1369.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1486, arg0);
};

// 855 obf: bootstrap.bgz._nla._bbz
MiniMenuAction.field_1370.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1487, arg0);
};

// 855 obf: bootstrap.bgz._nlc._bbz
MiniMenuAction.field_1371.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1488, arg0);
};

// 855 obf: bootstrap.bgz._nld._bbz
MiniMenuAction.field_1372.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1489, arg0);
};

// 855 obf: bootstrap.bgz._nmc._bbz
MiniMenuAction.field_1393.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1480, arg0);
};

// 855 obf: bootstrap.bgz._nme._bbz
MiniMenuAction.field_1394.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1481, arg0);
};

// 855 obf: bootstrap.bgz._nmf._bbz
MiniMenuAction.field_1395.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1482, arg0);
};

// 855 obf: bootstrap.bgz._nmg._bbz
MiniMenuAction.field_1396.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1483, arg0);
};

// 855 obf: bootstrap.bgz._nmh._bbz
MiniMenuAction.field_1397.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1484, arg0);
};

// 855 obf: bootstrap.bgz._nmi._bbz
MiniMenuAction.field_1398.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1485, arg0);
};

// 855 obf: bootstrap.bgz._nmk._bbz
MiniMenuAction.field_1399.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1486, arg0);
};

// 855 obf: bootstrap.bgz._nml._bbz
MiniMenuAction.field_1400.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1487, arg0);
};

// 855 obf: bootstrap.bgz._nmm._bbz
MiniMenuAction.field_1401.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1488, arg0);
};

// 855 obf: bootstrap.bgz._nmo._bbz
MiniMenuAction.field_1402.execute = (arg0: MiniMenuEntry): void => {
    method_4456(ClientProt.field_1489, arg0);
};

// 855 obf: bootstrap.uq.i
method_4456 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5180.field_1579.method_1155();
    const var2 = (var1 as typeof var1 & { method_1157: (arg0: unknown) => unknown }).method_1157(arg0);
    (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(arg1.method_1132());
    (var2 as { packet: { method_675: (arg0: number) => void } }).packet.method_675(Keyboard.method_284() ? 1 : 0);
    (
        field_5180.field_1579.method_1155() as (
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void }
        ) & { method_1156: (arg0: unknown) => void }
    ).method_1156(var2);
};

// 855 obf: bootstrap.bgz._nki._bbz
MiniMenuAction.field_1352.execute = (arg0: MiniMenuEntry): void => {
    method_4457(arg0.method_1132());
};

// 855 obf: bootstrap.bgz._nkj._bbz
MiniMenuAction.field_1353.execute = (arg0?: unknown): void => {
    method_4457(
        (
            field_5180.method_1149() as (
                | { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } }
                | { method_1152: () => number }
                | { method_1153: () => unknown }
            ) & { method_1153: () => unknown }
        ).method_1153()
    );
};

// 855 obf: bootstrap.uq.g
method_4457 = (arg0: unknown): void => {
    const var1 = field_5180.field_1579.method_1155();
    const var2 = (var1 as typeof var1 & { method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown }).method_1157(
        ClientProt.field_1490
    );
    (var2 as { packet: { method_676: (arg0: number) => void } }).packet.method_676(Keyboard.method_284() ? 1 : 0);
    (var2 as { packet: { method_188: (arg0: unknown) => void } }).packet.method_188(field_5180.interfaceManager.method_1162());
    (var2 as { packet: { method_684: (arg0: unknown) => void } }).packet.method_684(field_5180.interfaceManager.method_1160());
    (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(arg0);
    (var2 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(field_5180.interfaceManager.method_1161());
    (
        field_5180.field_1579.method_1155() as (
            | { method_1156: (arg0: { packet: unknown } | null) => void }
            | { method_1157: (arg0: unknown) => unknown }
            | { method_1157: (arg0: unknown) => { packet: unknown } }
            | { method_1156: (arg0: { packet: unknown }) => void }
        ) & { method_1156: (arg0: unknown) => void }
    ).method_1156(var2);
    if ((field_5180.method_1149() as (| { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } } | { method_1152: () => number } | { method_1153: () => unknown }) & { method_1153: () => unknown }).method_1153() !== arg0) {
        const var3 = field_5180.field_1583.method_1150(arg0);
        var3.method_229(field_5181);
        field_5180.field_1580.method_1158(field_5181[0], field_5181[2], false);
        field_5180.field_1581.method_1159(false);
    }
};

// 855 obf: bootstrap.uq.e
// 855 obf: bootstrap.uq
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 855 obf: bootstrap.uq._bg
    // 855 obf: bootstrap.uq.b
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () =>
            | { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } }
            | { method_1152: () => number }
            | { method_1153: () => unknown };
        // 855 obf: bootstrap._cny
        field_1578: { method_1154: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1155: () =>
                | { method_1156: (arg0: { packet: unknown } | null) => void }
                | { method_1157: (arg0: unknown) => unknown }
                | { method_1157: (arg0: unknown) => { packet: unknown } }
                | { method_1156: (arg0: { packet: unknown }) => void };
        };
        // 855 obf: bootstrap._cno
        field_1580: typeof MinimapOverlay;
        // 855 obf: bootstrap._cmp
        field_1581: { method_1159: (arg0: boolean) => void };
        // 855 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 855 obf: bootstrap._cmy
        field_1582: typeof MiniMenu;
        // 855 obf: bootstrap._cmw
        field_1583: {
            method_1165: (
                arg0: (
                    arg0: { method_1166: () => unknown },
                    arg1: {
                        // 855 obf: bootstrap._ntb
                        field_1585: string;
                    }
                ) => boolean,
                arg1: {
                    // 855 obf: bootstrap._ntb
                    field_1585: string;
                }
            ) => { method_1153: () => unknown };
            method_1150: (arg0: unknown) => { method_229: (arg0: Float32Array) => void };
        };
        // 855 obf: bootstrap._om
        field_1584: { method_1167: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_5180 = arg0;
    }

    // 855 obf: bootstrap.uq._nsz
    static readonly method_1168: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 855 obf: bootstrap._eem
        packet: Packet;
    } | null = method_4452;

    // 855 obf: bootstrap.uq._nta
    static method_1169(arg0: number, arg1: string): void {
        const var1 = field_5180.field_1583.method_1165(
            method_4458 as (
                arg0: { method_1166: () => unknown },
                arg1: {
                    // 855 obf: bootstrap._ntb
                    field_1585: string;
                }
            ) => boolean,
            { field_1585: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_1480;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_1481;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_1482;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_1483;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_1484;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_1485;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_1486;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_1487;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_1488;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_1489;
            } else {
                throw new Error('1365 ');
            }
            const var3 = field_5180.field_1579.method_1155();
            const var4 = (var3 as typeof var3 & { method_1157: (arg0: unknown) => unknown }).method_1157(var2);
            (var4 as { packet: { method_685: (arg0: unknown) => void } }).packet.method_685(var1.method_1153());
            (var4 as { packet: { method_675: (arg0: number) => void } }).packet.method_675(Keyboard.method_284() ? 1 : 0);
            (
                field_5180.field_1579.method_1155() as (
                    | { method_1156: (arg0: { packet: unknown } | null) => void }
                    | { method_1157: (arg0: unknown) => unknown }
                    | { method_1157: (arg0: unknown) => { packet: unknown } }
                    | { method_1156: (arg0: { packet: unknown }) => void }
                ) & { method_1156: (arg0: unknown) => void }
            ).method_1156(var4);
        }
    }

    // 855 obf: bootstrap.uq._ntt
    static method_1170(arg0: string): undefined {
        if (!field_5180.interfaceManager.method_1163() || (field_5180.interfaceManager.method_1164() & (TargetMask.field_1111 | TargetMask.field_1112)) === 0) {
            return;
        }
        const var1 = field_5180.field_1583.method_1165(
            method_4458 as (
                arg0: { method_1166: () => unknown },
                arg1: {
                    // 855 obf: bootstrap._ntb
                    field_1585: string;
                }
            ) => boolean,
            { field_1585: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_5180.method_1149() as (| { method_1150: () => { method_1151: () => unknown; method_229: (arg0: unknown) => unknown } } | { method_1152: () => number } | { method_1153: () => unknown }) & { method_1153: () => unknown }).method_1153() === var1.method_1153()) {
            if ((field_5180.interfaceManager.method_1164() & TargetMask.field_1112) === 0) {
                return;
            }
        } else if ((field_5180.interfaceManager.method_1164() & TargetMask.field_1111) === 0) {
            return;
        }

        method_4457(var1.method_1153());
    }
}

// 855 obf: bootstrap.uq.a
method_4458 = (arg0, arg1): boolean => {
    if (arg1.field_1585 === undefined) {
        throw new Error('1366 ');
    }
    const var1 = arg0.method_1166();
    return var1 !== undefined && arg1.field_1585 !== undefined && var1.toLowerCase() === arg1.field_1585.toLowerCase();
};

// 855 obf: bootstrap.bgz._nll._bbz
MiniMenuAction.field_1382.execute = (arg0): void => {
    method_4459(ClientTriggerType.field_1558, arg0);
};

// 855 obf: bootstrap.bgz._nln._bbz
MiniMenuAction.field_1383.execute = (arg0): void => {
    method_4459(ClientTriggerType.field_1559, arg0);
};

// 855 obf: bootstrap.bgz._nlp._bbz
MiniMenuAction.field_1384.execute = (arg0): void => {
    method_4459(ClientTriggerType.field_1560, arg0);
};

// 855 obf: bootstrap.bgz._nlr._bbz
MiniMenuAction.field_1385.execute = (arg0): void => {
    method_4459(ClientTriggerType.field_1561, arg0);
};

// 855 obf: bootstrap.bgz._nlt._bbz
MiniMenuAction.field_1386.execute = (arg0): void => {
    method_4459(ClientTriggerType.field_1562, arg0);
};

// 855 obf: bootstrap.uq.c
method_4459 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_1133();
    field_5180.field_1584.method_1167(arg0, arg1.method_1132(), var1);
};
