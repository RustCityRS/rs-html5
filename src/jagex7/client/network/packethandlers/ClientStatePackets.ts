import type { class_48 } from '../../../unidentified/class_48';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher_ } from '../../login/WorldSwitcher';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { PlayerList } from '../../scene/PlayerList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { BuildMode } from '../../../game/runetek5/scene/BuildMode';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { RGBAImage } from '../../../image/RGBAImage';
import { ClientState } from '../../ClientState';

// 831 obf: bootstrap.ih.a
let field_6811: number;
// 831 obf: bootstrap.ih.j
let field_6812: number;
// 831 obf: bootstrap.ih.d
let field_6813: number;
// 831 obf: bootstrap.ih.h
let field_6814: number;

// 831 obf: bootstrap.ih.i
let field_6815: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;
    // 831 obf: bootstrap._cmd
    field_2697: typeof WorldSwitcher_;

    // 831 obf: bootstrap._ckz
    method_3179: (arg0: number) => void;
    // 831 obf: bootstrap._cms
    field_3318: { method_3924: () => boolean; method_3925: () => void };
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_1811: () => unknown;
        method_3510: (arg0: CoordGrid, arg1: number, arg2: unknown[][][], arg3: unknown, arg4: unknown) => boolean;
        method_3065: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_2777: () => void };
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
    // 831 obf: bootstrap._on
    field_2256: { method_2947: (arg0: HookRequest) => void; method_3926: (arg0: unknown, arg1: number, arg2: number) => void };

    // 831 obf: bootstrap._cky
    getMainState: () => number;

    // 831 obf: bootstrap._clh
    method_2711: () => { method_3807: (arg0: number) => void };

    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_3153: () => unknown; method_3154: (arg0: number) => void }
        | { method_3155: () => number; method_3156: (arg0: number) => void };
};
// 831 obf: bootstrap.ih.c
let field_6816: string;

// 831 obf: bootstrap.ih.g
// 831 obf: bootstrap.ih
export class ClientStatePackets {
    private constructor() {}

    // 831 obf: bootstrap.ih._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;
        // 831 obf: bootstrap._cmd
        field_2697: typeof WorldSwitcher_;

        // 831 obf: bootstrap._ckz
        method_3179: (arg0: number) => void;
        // 831 obf: bootstrap._cms
        field_3318: typeof ConnectionManager;
        // 831 obf: bootstrap._cnv
        field_2178: typeof PlayerList;
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
        // 831 obf: bootstrap._clu
        sceneManager: typeof SceneManager;
        // 831 obf: bootstrap._cpq
        interfaceManager: { method_2777: () => void };
        // 831 obf: bootstrap._cnx
        field_3685: typeof MiniMenu;
        // 831 obf: bootstrap._cnq
        field_287: typeof DelayedStateChange;
        // 831 obf: bootstrap._on
        field_2256: { method_2947: (arg0: HookRequest) => void; method_3926: (arg0: unknown, arg1: number, arg2: number) => void };

        // 831 obf: bootstrap._cky
        getMainState: () => number;

        // 831 obf: bootstrap._clh
        method_2711: () => { method_3807: (arg0: number) => void };

        // 831 obf: bootstrap._clb
        method_1810: () => class_48;
    }): void {
        field_6815 = arg0;
        field_6816 = LocalisedText.field_2636[field_6815.clientParameters.field_2699.value.id];
    }
}

// 831 obf: bootstrap.cbl._fqu._bel
ServerProt.field_234.handler = (arg0, arg1): void => {
    field_6815.field_3591.method_3922(field_6815.field_3591.method_3923());
};

// 831 obf: bootstrap.cbl._fqv._bel
ServerProt.field_235.handler = (arg0, arg1): void => {
    field_6815.field_3591.method_3922(false);
};

// 831 obf: bootstrap.cbl._frh._bel
ServerProt.field_243.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.method_241();
    const var3 = arg0.g1() === 1;
    field_6815.field_2697.method_3689(var3);
    field_6815.field_2697.method_3687();
    field_6815.field_2697.method_3589(var1, var2);
    field_6815.method_3179(ClientState.field_560);
};
{
    field_6811 = 1;
    field_6812 = 2;
    field_6813 = 3;
    field_6814 = 4;
    ServerProt.field_236.handler = (arg0: Packet, arg1) => {
        if (field_6815.field_3318.method_3924()) {
            field_6815.field_2178.method_1903(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.method_259();
        const var3 = arg0.method_259();
        if (var3 === field_6811) {
            var1 = BuildMode.field_3143;
        } else if (var3 === field_6812) {
            var1 = BuildMode.field_3144;
        } else if (var3 === field_6813) {
            var1 = BuildMode.field_3145;
        } else if (var3 === field_6814) {
            var1 = BuildMode.field_3146;
        }

        const var4 = arg0.method_226();
        const var5 = arg0.method_257();
        const var6 = (var5 & 1) !== 0;
        const var7 = arg0.method_226();
        if (var2 !== 3) {
            throw new Error('746 ' + var2);
        }
        const var8 = Math.floor(field_6815.field_2255.method_2676() / MapConstants.field_911);
        const var9 = {
            x: (var4 - Math.floor(var8 / 2)) * 8,
            field_1989: (var7 - Math.floor(var8 / 2)) * 8
        };
        const var10 = new CoordGrid(
            0,
            var9.x + field_6815.field_2255.method_2676() / 2,
            var9.field_1989 + field_6815.field_2255.method_2676() / 2
        );
        arg0.method_248();
        const var11 = new Array<number[][]>(MapConstants.field_649);
        for (let var12 = 0; var12 < MapConstants.field_649; var12++) {
            var11[var12] = new Array<number[]>(var8);
            for (let var13 = 0; var13 < var8; var13++) {
                var11[var12][var13] = new Array<number>(var8);
                for (let var14 = 0; var14 < var8; var14++) {
                    const var15 = arg0.method_249(1);
                    if (var15 === 1) {
                        var11[var12][var13][var14] = arg0.method_249(26);
                    } else {
                        var11[var12][var13][var14] = -1;
                    }
                }
            }
        }
        arg0.method_251();
        const var16 = field_6815.sceneManager.method_1811();
        if (var1 === BuildMode.field_3143 || var1 === BuildMode.field_3145 || var16 === null) {
            if (!field_6815.sceneManager.method_3510(var10, var8, var11, field_6815.field_2255.method_2744(), var1)) {
                return true;
            }
        } else {
            (field_6815.sceneManager.method_1811() as { method_3496: (arg0: number[][][], arg1: unknown) => void }).method_3496(
                var11,
                var1
            );
            field_6815.interfaceManager.method_2777();
        }
        RGBAImage.method_810();
        field_6815.field_2255.method_3072().setPosition(new Float32Array([var9.x * 512 + 26624, 5e3, var9.field_1989 * 512 + 26624]));
        field_6815.field_2255.method_3078(var1, var9);
        if (field_6815.field_3318.method_3924()) {
            field_6815.field_3318.method_3925();
        }
    };

    ServerProt.field_237.handler = (arg0: Packet, arg1) => {
        if (field_6815.field_3318.method_3924()) {
            field_6815.field_2178.method_1903(arg0, arg1);
        }
        const var1 = arg0.method_258() === 1;
        const var2 = arg0.method_258();
        const var3 = arg0.method_266();
        const var4 = arg0.method_266();
        const var5 = arg0.method_259();
        if (var5 !== 3) {
            throw new Error('747 ' + var5);
        }
        const var6 = {
            x: (var4 - (field_6815.field_2255.method_2676() >> 4)) * 8,
            field_1989: (var3 - (field_6815.field_2255.method_2676() >> 4)) * 8
        };
        const var7 = new CoordGrid(
            0,
            var6.x + field_6815.field_2255.method_2676() / 2,
            var6.field_1989 + field_6815.field_2255.method_2676() / 2
        );
        const var8 = field_6815.sceneManager.method_1811();
        const var9 = (
            WorldMapAreas.method_3222 as ((arg0: typeof var7) => ReturnType<typeof WorldMapAreas.method_3222>) &
                typeof WorldMapAreas.method_3222
        )(var7);
        if (var8 === null || (var8 as typeof var8 & { method_2429: () => unknown }).method_2429() !== var9) {
            if (!field_6815.sceneManager.method_3065(var7, field_6815.field_2255.method_2744())) {
                return true;
            }
            RGBAImage.method_810();
            field_6815.field_2255
                .method_3072()
                .setPosition(
                    new Float32Array([
                        var6.x * 512 + (field_6815.field_2255.method_2676() / 2) * 512,
                        5e3,
                        var6.field_1989 * 512 + (field_6815.field_2255.method_2676() / 2) * 512
                    ])
                );
        }
        field_6815.field_2255.method_3078(BuildMode.field_1234, var6);
        if (field_6815.field_3318.method_3924()) {
            field_6815.field_3318.method_3925();
        }
    };

    ServerProt.field_168.handler = (arg0, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.method_241() : field_6816;
        let var2 = arg1 > 0 ? arg0.method_226() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_6815.field_3685.method_3750(var1, var2);
    };

    ServerProt.field_135.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_259();
        const var2 = arg0.method_258();
        let var3: number;
        let var4: number;
        if (var1 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_6815.field_2255.method_1897();
            var3 = (var5.x + var1) * MapConstants.field_912;
            var4 = (var5.field_1989 + var2) * MapConstants.field_912;
        }
        field_6815.field_287.method_3249(true, var3, var4);
    };
}
// 831 obf: bootstrap.ih.e
let field_6818 = 0;

// 831 obf: bootstrap.cbl._foj._bel
ServerProt.field_192.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_241();

    const var2 = {
        field_2766: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 831 obf: bootstrap._hpx
        field_2766: { isObject: boolean; isInteger: boolean; value: number }[];
        // 831 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6815.field_287.method_42();
    for (let var3 = var2.field_2766.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_2766[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_241()
            };
        } else {
            var2.field_2766[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = HookRequest(var2, field_6818++);
    field_6815.field_2256.method_2947(var4);
};

// 831 obf: bootstrap.cbl._fqt._bel
ServerProt.field_233.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (field_6815.getMainState() === ClientState.field_555) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6815.method_2711().method_3807(var1);
};

// 831 obf: bootstrap.cbl._fsb._bel
ServerProt.field_258.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_287();
    const var2 = field_6815.method_1810();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3153: () => unknown }).method_3153() !== var1) {
            (var2 as typeof var2 & { method_3154: (arg0: unknown) => void }).method_3154(var1);
            field_6815.field_2256.method_3926(ClientTriggerType.field_2366, -1, -1);
        }
    }
};

// 831 obf: bootstrap.cbl._fsd._bel
ServerProt.field_259.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_287();
    const var2 = field_6815.method_1810();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3155: () => unknown }).method_3155() !== var1) {
            (var2 as typeof var2 & { method_3156: (arg0: unknown) => void }).method_3156(var1);
            field_6815.field_2256.method_3926(ClientTriggerType.field_2368, -1, -1);
        }
    }
};
