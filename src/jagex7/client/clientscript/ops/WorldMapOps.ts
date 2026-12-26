import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 783 obf: bootstrap.cab.c
let method_5110: (arg0: number, arg1?: CoordGrid) => void;

// 783 obf: bootstrap.cab.a
let field_6556: {
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_3668: () => void;
        method_3669: () => void;
        method_3673: () => unknown;
        method_3667: () => void;
        method_1745: () => unknown;
        method_3675: (arg0: number, arg1: boolean) => boolean;
        method_3676: (arg0: CoordGrid) => boolean;
        method_3670: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_3548: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 783 obf: bootstrap._cnr
    field_3075: {
        method_3845: () => void;
        method_3838: (arg0: number) => void;
        method_3839: (arg0: number) => void;
        method_3840: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_3836: (arg0: unknown, arg1: unknown) => void;
        method_3837: (arg0: unknown) => unknown;
        method_3847: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_3832: (arg0: number, arg1: boolean) => void;
        method_3834: (arg0: number, arg1: boolean) => void;
        method_3830: (arg0: boolean) => void;
        method_3852: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_3848: (arg0: unknown) => void;
        method_3849: (arg0: unknown) => unknown;
        method_3833: (arg0: number) => unknown;
        method_3835: (arg0: number) => unknown;
        method_3831: () => unknown;
        method_3841: (arg0: number, arg1: boolean) => void;
        method_3842: (arg0: number) => unknown;
        method_3843: (arg0: number, arg1: boolean) => unknown;
        method_3844: (arg0: number) => boolean;
        method_921: () => unknown;
        method_3851: () => { field_4038: unknown; field_4039: unknown };
        method_3850: () => { field_4038: unknown; field_4039: unknown };
        method_1633: (arg0: {
            method_3645: (arg0: boolean) => void;
            method_2635: (arg0: boolean) => void;
            method_2665: () => { method_1042: unknown };
        }) => void;
    };
    // 783 obf: bootstrap._ie
    field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
    // 783 obf: bootstrap._cmu
    field_1691: { method_2665: () => unknown };
};
// 783 obf: bootstrap.cab.b
// 783 obf: bootstrap.cab
export class WorldMapOps {
    private constructor() {}

    // 783 obf: bootstrap.cab._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjz
        sceneManager: {
            method_3668: () => void;
            method_3669: () => void;
            method_3673: () => unknown;
            method_3667: () => void;
            method_1745: () => unknown;
            method_3675: (arg0: number, arg1: boolean) => boolean;
            method_3676: (arg0: CoordGrid) => boolean;
            method_3670: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_3548: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 783 obf: bootstrap._cnr
        field_3075: {
            method_3845: () => void;
            method_3838: (arg0: number) => void;
            method_3839: (arg0: number) => void;
            method_3840: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_3836: (arg0: unknown, arg1: unknown) => void;
            method_3837: (arg0: unknown) => unknown;
            method_3847: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_3832: (arg0: number, arg1: boolean) => void;
            method_3834: (arg0: number, arg1: boolean) => void;
            method_3830: (arg0: boolean) => void;
            method_3852: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_3848: (arg0: unknown) => void;
            method_3849: (arg0: unknown) => unknown;
            method_3833: (arg0: number) => unknown;
            method_3835: (arg0: number) => unknown;
            method_3831: () => unknown;
            method_3841: (arg0: number, arg1: boolean) => void;
            method_3842: (arg0: number) => unknown;
            method_3843: (arg0: number, arg1: boolean) => unknown;
            method_3844: (arg0: number) => boolean;
            method_921: () => unknown;
            method_3851: () => { field_4038: unknown; field_4039: unknown };
            method_3850: () => { field_4038: unknown; field_4039: unknown };
            method_1633: (arg0: {
                method_3645: (arg0: boolean) => void;
                method_2635: (arg0: boolean) => void;
                method_2665: () => { method_1042: unknown };
            }) => void;
        };
        // 783 obf: bootstrap._ie
        field_2052: { method_2019: (arg0: number, arg1: unknown) => unknown };
        // 783 obf: bootstrap._cmu
        field_1691: { method_2665: () => unknown };
    }): void {
        field_6556 = arg0;
    }
}

// 783 obf: bootstrap.bfl._qrr._bbq
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1387 ');
};

// 783 obf: bootstrap.bfl._qqz._bbq
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1388 ');
};

// 783 obf: bootstrap.bfl._ruw._bbq
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1389 ');
};

// 783 obf: bootstrap.bfl._qqm._bbq
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (WorldMapAreas.method_3358(var1) === undefined) {
        throw new Error('1390 ' + var1 + '1390 ');
    }
    field_6556.sceneManager.method_3668();
    method_5110(var1);
};

// 783 obf: bootstrap.bfl._qqo._bbq
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_6556.sceneManager.method_3669();
    let var1 = field_6556.sceneManager.method_3673();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_3140: () => { method_3257: () => void } }[])[var2].method_3140().method_3257();
    }
    field_6556.sceneManager.method_3667();
    var1 = field_6556.sceneManager.method_3673();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_2635: (arg0: boolean) => void }[])[var3].method_2635(false);
    }
    field_6556.field_3075.method_3845();
};

// 783 obf: bootstrap.bfl._ruc._bbq
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6556.sceneManager.method_1745();
    if (var1 !== null && (var1 as typeof var1 & { method_2441: () => unknown }).method_2441()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._qqy._bbq
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 5;
    const var1 = arg0.field_822[arg0.field_823] / 100;
    const var2 = arg0.field_822[arg0.field_823 + 1] / 100;
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    const var6 = field_6556.sceneManager.method_1745();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_3649: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_3649(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 783 obf: bootstrap.bfl._qqq._bbq
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 783 obf: bootstrap.bfl._rug._bbq
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 === 0) {
        arg0.field_822[arg0.field_823++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.field_822[arg0.field_823++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.field_822[arg0.field_823++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.field_822[arg0.field_823++] = -1;
    }
};

// 783 obf: bootstrap.bfl._qqs._bbq
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 === MapOverlayManager.field_4042) {
        field_6556.field_3075.method_3838(var2);
    } else if (var1 === MapOverlayManager.field_4043) {
        field_6556.field_3075.method_3839(var2);
    } else if (var1 === MapOverlayManager.field_4044) {
        field_6556.field_3075.method_3840(var2);
    }
};

// 783 obf: bootstrap.bfl._ruj._bbq
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_4042) {
        var2 = field_6556.field_3075.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_4043) {
        var2 = field_6556.field_3075.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_4044) {
        var2 = field_6556.field_3075.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var2 as number;
    }
};

// 783 obf: bootstrap.bfl._qqr._bbq
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    field_6556.field_3075.method_3836(var1, var2);
};

// 783 obf: bootstrap.bfl._ruh._bbq
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = field_6556.field_3075.method_3837(var1) as number;
};

// 783 obf: bootstrap.bfl._rue._bbq
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = field_6556.sceneManager.method_1745();
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    const var4 = arg0.field_822[arg0.field_823 + 2];
    let var5 = field_6556.field_3075.method_3847(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_824[arg0.field_825++] = var5 as string;
};

// 783 obf: bootstrap.bfl._ruk._bbq
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823] * MapConstants.field_1586;
    const var2 = arg0.field_822[arg0.field_823 + 1] * MapConstants.field_1586;
    const var3 = MapOverlayManager.method_3846(var1, 0, var2);
    arg0.field_822[arg0.field_823++] = Math.floor(var3.x);
    arg0.field_822[arg0.field_823++] = Math.floor(var3.y);
};

// 783 obf: bootstrap.bfl._rvg._bbq
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_823 -= 2;
    let var2 = false;
    var1 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_3355 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3355>) &
            typeof WorldMapAreas.method_3355
    )(var1);
    if (var4 === null) {
        arg0.field_823 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_3251() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._qrq._bbq
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 0;
    const var3 = field_6556.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    field_6556.field_3075.method_3832(var1, var2);
};

// 783 obf: bootstrap.bfl._qrp._bbq
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 0;
    field_6556.field_3075.method_3834(var1, var2);
};

// 783 obf: bootstrap.bfl._qrl._bbq
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823] === 0;
    field_6556.field_3075.method_3830(var1);
};

// 783 obf: bootstrap.bfl._rvu._bbq
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = field_6556.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_822[arg0.field_823 + 1]);
    const var4 = field_6556.field_3075.method_3852(var2, var3);
    if (var4 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var4.pack();
    }
};

// 783 obf: bootstrap.bfl._qrj._bbq
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6556.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    field_6556.field_3075.method_3848(var1);
};

// 783 obf: bootstrap.bfl._qrn._bbq
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6556.field_3075.method_3849(var1);
};

// 783 obf: bootstrap.bfl._ruy._bbq
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = WorldMapAreas.method_3358(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = var2.method_3253()!.pack();
    }
};

// 783 obf: bootstrap.bfl._rva._bbq
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = WorldMapAreas.method_3358(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_822[arg0.field_823++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_822[arg0.field_823++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 783 obf: bootstrap.bfl._rvb._bbq
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = WorldMapAreas.method_3358(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_822[arg0.field_823++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_822[arg0.field_823++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_822[arg0.field_823++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_822[arg0.field_823++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 783 obf: bootstrap.bfl._rvh._bbq
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = WorldMapAreas.method_3358(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var2.method_3256();
    }
};

// 783 obf: bootstrap.bfl._rvs._bbq
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6556.sceneManager.method_1745();
    arg0.field_822[arg0.field_823++] =
        var1 !== null ? (var1 as typeof var1 & { method_3140: () => { method_3251: () => number } }).method_3140().method_3251() : -1;
};

// 783 obf: bootstrap.bfl._rvr._bbq
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6556.field_2052.method_2019(Js5ConfigGroup_.field_1142.field_634, var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    const var3 = field_6556.field_3075.method_3833(var1);
    arg0.field_822[arg0.field_823++] = var3 ? 0 : 1;
};

// 783 obf: bootstrap.bfl._rvq._bbq
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6556.field_3075.method_3835(var1);
    arg0.field_822[arg0.field_823++] = var2 ? 0 : 1;
};

// 783 obf: bootstrap.bfl._rvp._bbq
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6556.field_3075.method_3831() ? 0 : 1;
};

// 783 obf: bootstrap.bfl._qqu._bbq
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_6556.field_3075.method_3841(var1, var2);
};

// 783 obf: bootstrap.bfl._rul._bbq
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 < 0 || var1 > 2) {
        arg0.field_822[arg0.field_823++] = 0;
        return;
    }
    arg0.field_822[arg0.field_823++] = field_6556.field_3075.method_3842(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qqw._bbq
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 1;
    if (!field_6556.field_3075.method_3843(var1, var2)) {
        return;
    }
};

// 783 obf: bootstrap.bfl._rum._bbq
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    let var2 = field_6556.field_3075.method_3844(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_822[arg0.field_823++] = var2 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rvm._bbq
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_822[--arg0.field_823]);
    const var2 = (field_6556.sceneManager.method_1745() as { method_3140: () => { method_3260: (arg0: CoordGrid) => unknown } })
        .method_3140()
        .method_3260(var1);
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { field_1784: number }).field_1784;
    }
};

// 783 obf: bootstrap.bfl._ruq._bbq
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_822[--arg0.field_823];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_3356 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3356>) &
            typeof WorldMapAreas.method_3356
    )(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var2.method_3251();
    }
};

// 783 obf: bootstrap.bfl._rus._bbq
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = WorldMapAreas.method_3358(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    if (var2 === undefined || var2.method_2508() === undefined) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = var2.method_2508()!;
    }
};

// 783 obf: bootstrap.bfl._ruu._bbq
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1391 ');
};

// 783 obf: bootstrap.bfl._rvn._bbq
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1392 ');
};

// 783 obf: bootstrap.bfl._rvk._bbq
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1393 ');
};

// 783 obf: bootstrap.bfl._ruo._bbq
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1394 ');
};

// 783 obf: bootstrap.bfl._rvj._bbq
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6556.field_3075.method_921() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qrf._bbq
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1395 ');
};

// 783 obf: bootstrap.bfl._qrd._bbq
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1396 ');
};

// 783 obf: bootstrap.bfl._rve._bbq
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6556.field_3075.method_3851();
    if (var1 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var1.field_4038 as number;
        arg0.field_822[arg0.field_823++] = var1.field_4039 as number;
    }
};

// 783 obf: bootstrap.bfl._rvc._bbq
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6556.field_3075.method_3850();
    if (var1 === undefined) {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = -1;
    } else {
        arg0.field_822[arg0.field_823++] = var1.field_4038 as number;
        arg0.field_822[arg0.field_823++] = var1.field_4039 as number;
    }
};

// 783 obf: bootstrap.bfl._qrb._bbq
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    method_5110(var1);
};

// 783 obf: bootstrap.bfl._qrh._bbq
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    let var2: CoordGrid | number = arg0.field_822[arg0.field_823 + 1];
    var2 = new CoordGrid(var2);
    method_5110(var1, var2);
};

// 783 obf: bootstrap.bfl._qrk._bbq
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    let var2: CoordGrid | number = arg0.field_822[arg0.field_823 + 1];
    var2 = new CoordGrid(var2);
    method_5110(var1, var2);
};

// 783 obf: bootstrap.cab.c
method_5110 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_6556.field_1691.method_2665();
    let var2 = field_6556.sceneManager.method_3675(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_6556.sceneManager.method_3676(arg1);
    }
    if (!var2) {
        if (!field_6556.sceneManager.method_3670(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_6556.sceneManager.method_3548(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_6556.sceneManager.method_1745();
    (var3 as { method_3645: (arg0: boolean) => void }).method_3645(true);
    (var3 as { method_2635: (arg0: boolean) => void }).method_2635(true);
    const var4 = WorldMapAreas.method_3358(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2665: () => unknown }).method_2665();
    (var5 as { method_1042: (arg0: number, arg1: number) => void }).method_1042(var4.method_3254(), 0);
    field_6556.field_3075.method_1633(
        var3 as { method_3645: (arg0: boolean) => void; method_2635: (arg0: boolean) => void; method_2665: () => { method_1042: unknown } }
    );
};
