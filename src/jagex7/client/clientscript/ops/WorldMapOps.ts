import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 831 obf: bootstrap.jk.c
let method_5410: (arg0: number, arg1?: CoordGrid) => void;

// 831 obf: bootstrap.jk.a
let field_7157: {
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_3506: () => void;
        method_3507: () => void;
        method_3511: () => unknown;
        method_3505: () => void;
        method_1811: () => unknown;
        method_3513: (arg0: number, arg1: boolean) => boolean;
        method_3514: (arg0: CoordGrid) => boolean;
        method_3508: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_3065: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 831 obf: bootstrap._cpo
    field_4054: {
        method_2455: () => void;
        method_2444: (arg0: number) => void;
        method_2445: (arg0: number) => void;
        method_2446: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_2442: (arg0: unknown, arg1: unknown) => void;
        method_2443: (arg0: unknown) => unknown;
        method_2457: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_2438: (arg0: number, arg1: boolean) => void;
        method_2440: (arg0: number, arg1: boolean) => void;
        method_2436: (arg0: boolean) => void;
        method_2464: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_2460: (arg0: unknown) => void;
        method_2461: (arg0: unknown) => unknown;
        method_2447: (arg0: unknown) => void;
        field_2918: unknown;
        method_2448: (arg0: unknown) => void;
        field_2917: unknown;
        method_2449: (arg0: boolean) => void;
        method_2450: () => void;
        method_2439: (arg0: number) => unknown;
        method_2441: (arg0: number) => unknown;
        method_2437: () => unknown;
        method_2451: (arg0: number, arg1: boolean) => void;
        method_2452: (arg0: number) => unknown;
        method_2453: (arg0: number, arg1: boolean) => unknown;
        method_2454: (arg0: number) => boolean;
        method_815: () => unknown;
        method_2463: () => { field_2913: unknown; field_2914: unknown };
        method_2462: () => { field_2913: unknown; field_2914: unknown };
        method_1642: (arg0: {
            method_3481: (arg0: boolean) => void;
            method_2851: (arg0: boolean) => void;
            method_2744: () => { method_585: unknown };
        }) => void;
    };
    // 831 obf: bootstrap._il
    field_1946: { method_1483: (arg0: number, arg1: number) => unknown };
    // 831 obf: bootstrap._coy
    field_2255: { method_2744: () => unknown };
};
// 831 obf: bootstrap.jk.b
// 831 obf: bootstrap.jk
export class WorldMapOps {
    private constructor() {}

    // 831 obf: bootstrap.jk._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clu
        sceneManager: {
            method_3506: () => void;
            method_3507: () => void;
            method_3511: () => unknown;
            method_3505: () => void;
            method_1811: () => unknown;
            method_3513: (arg0: number, arg1: boolean) => boolean;
            method_3514: (arg0: CoordGrid) => boolean;
            method_3508: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_3065: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 831 obf: bootstrap._cpo
        field_4054: {
            method_2455: () => void;
            method_2444: (arg0: number) => void;
            method_2445: (arg0: number) => void;
            method_2446: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_2442: (arg0: unknown, arg1: unknown) => void;
            method_2443: (arg0: unknown) => unknown;
            method_2457: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_2438: (arg0: number, arg1: boolean) => void;
            method_2440: (arg0: number, arg1: boolean) => void;
            method_2436: (arg0: boolean) => void;
            method_2464: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_2460: (arg0: unknown) => void;
            method_2461: (arg0: unknown) => unknown;
            method_2447: (arg0: unknown) => void;
            field_2918: unknown;
            method_2448: (arg0: unknown) => void;
            field_2917: unknown;
            method_2449: (arg0: boolean) => void;
            method_2450: () => void;
            method_2439: (arg0: number) => unknown;
            method_2441: (arg0: number) => unknown;
            method_2437: () => unknown;
            method_2451: (arg0: number, arg1: boolean) => void;
            method_2452: (arg0: number) => unknown;
            method_2453: (arg0: number, arg1: boolean) => unknown;
            method_2454: (arg0: number) => boolean;
            method_815: () => unknown;
            method_2463: () => { field_2913: unknown; field_2914: unknown };
            method_2462: () => { field_2913: unknown; field_2914: unknown };
            method_1642: (arg0: {
                method_3481: (arg0: boolean) => void;
                method_2851: (arg0: boolean) => void;
                method_2744: () => { method_585: unknown };
            }) => void;
        };
        // 831 obf: bootstrap._il
        field_1946: { method_1483: (arg0: number, arg1: number) => unknown };
        // 831 obf: bootstrap._coy
        field_2255: { method_2744: () => unknown };
    }): void {
        field_7157 = arg0;
    }
}

// 831 obf: bootstrap.re._rsv._bcq
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('493 ');
};

// 831 obf: bootstrap.re._rsc._bcq
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('494 ');
};

// 831 obf: bootstrap.re._sxh._bcq
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('495 ');
};

// 831 obf: bootstrap.re._rro._bcq
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (WorldMapAreas.method_3224(var1) === undefined) {
        throw new Error('496 ' + var1 + '496 ');
    }
    field_7157.sceneManager.method_3506();
    method_5410(var1);
};

// 831 obf: bootstrap.re._rrq._bcq
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_7157.sceneManager.method_3507();
    let var1 = field_7157.sceneManager.method_3511();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_2429: () => { method_3217: () => void } }[])[var2].method_2429().method_3217();
    }
    field_7157.sceneManager.method_3505();
    var1 = field_7157.sceneManager.method_3511();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_2851: (arg0: boolean) => void }[])[var3].method_2851(false);
    }
    field_7157.field_4054.method_2455();
};

// 831 obf: bootstrap.re._swn._bcq
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_7157.sceneManager.method_1811();
    if (var1 !== null && (var1 as typeof var1 & { method_1819: () => unknown }).method_1819()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._rsa._bcq
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 5;
    const var1 = arg0.field_639[arg0.field_640] / 100;
    const var2 = arg0.field_639[arg0.field_640 + 1] / 100;
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    const var6 = field_7157.sceneManager.method_1811();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_3485: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_3485(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 831 obf: bootstrap.re._rrs._bcq
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === 0) {
        LODConstants.method_2844(var2);
    } else if (var1 === 1) {
        LODConstants.method_2845(var2);
    } else if (var1 === 2) {
        LODConstants.method_2846(var2);
    }
};

// 831 obf: bootstrap.re._swq._bcq
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 === 0) {
        arg0.field_639[arg0.field_640++] = LODConstants.method_2841();
    } else if (var1 === 1) {
        arg0.field_639[arg0.field_640++] = LODConstants.method_2842();
    } else if (var1 === 2) {
        arg0.field_639[arg0.field_640++] = LODConstants.method_2843();
    } else {
        arg0.field_639[arg0.field_640++] = -1;
    }
};

// 831 obf: bootstrap.re._rrv._bcq
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 === MapOverlayManager.field_2919) {
        field_7157.field_4054.method_2444(var2);
    } else if (var1 === MapOverlayManager.field_2920) {
        field_7157.field_4054.method_2445(var2);
    } else if (var1 === MapOverlayManager.field_2921) {
        field_7157.field_4054.method_2446(var2);
    }
};

// 831 obf: bootstrap.re._swu._bcq
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_2919) {
        var2 = field_7157.field_4054.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_2920) {
        var2 = field_7157.field_4054.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_2921) {
        var2 = field_7157.field_4054.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var2 as number;
    }
};

// 831 obf: bootstrap.re._rru._bcq
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    field_7157.field_4054.method_2442(var1, var2);
};

// 831 obf: bootstrap.re._sws._bcq
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = field_7157.field_4054.method_2443(var1) as number;
};

// 831 obf: bootstrap.re._swo._bcq
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = field_7157.sceneManager.method_1811();
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = arg0.field_639[arg0.field_640 + 2];
    let var5 = field_7157.field_4054.method_2457(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_641[arg0.field_642++] = var5 as string;
};

// 831 obf: bootstrap.re._sww._bcq
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640] * MapConstants.field_912;
    const var2 = arg0.field_639[arg0.field_640 + 1] * MapConstants.field_912;
    const var3 = MapOverlayManager.method_2456(var1, 0, var2);
    arg0.field_639[arg0.field_640++] = Math.floor(var3.x);
    arg0.field_639[arg0.field_640++] = Math.floor(var3.y);
};

// 831 obf: bootstrap.re._sxp._bcq
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_640 -= 2;
    let var2 = false;
    var1 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_3221 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3221>) &
            typeof WorldMapAreas.method_3221
    )(var1);
    if (var4 === null) {
        arg0.field_640 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_3210() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._rst._bcq
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 0;
    const var3 = field_7157.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    field_7157.field_4054.method_2438(var1, var2);
};

// 831 obf: bootstrap.re._rsr._bcq
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 0;
    field_7157.field_4054.method_2440(var1, var2);
};

// 831 obf: bootstrap.re._rso._bcq
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640] === 0;
    field_7157.field_4054.method_2436(var1);
};

// 831 obf: bootstrap.re._sye._bcq
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = field_7157.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_639[arg0.field_640 + 1]);
    const var4 = field_7157.field_4054.method_2464(var2, var3);
    if (var4 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var4.pack();
    }
};

// 831 obf: bootstrap.re._rsk._bcq
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7157.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    field_7157.field_4054.method_2460(var1);
};

// 831 obf: bootstrap.re._rsq._bcq
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7157.field_4054.method_2461(var1);
};

// 831 obf: bootstrap.re._tmd._bcq
ClientScriptOpCode._worldmap_setflashloops.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_7157.field_4054.method_2447(var1);
};

// 831 obf: bootstrap.re._tmf._bcq
ClientScriptOpCode._worldmap_setflashloops_default.execute = (arg0?: ClientScriptState): void => {
    field_7157.field_4054.method_2447(field_7157.field_4054.field_2918);
};

// 831 obf: bootstrap.re._tmh._bcq
ClientScriptOpCode._worldmap_setflashtics.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_7157.field_4054.method_2448(var1);
};

// 831 obf: bootstrap.re._tmj._bcq
ClientScriptOpCode._worldmap_setflashtics_default.execute = (arg0?: ClientScriptState): void => {
    field_7157.field_4054.method_2448(field_7157.field_4054.field_2917);
};

// 831 obf: bootstrap.re._tmk._bcq
ClientScriptOpCode._worldmap_perpetualflash.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640] === 1;
    field_7157.field_4054.method_2449(var1);
};

// 831 obf: bootstrap.re._tml._bcq
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = (arg0?: ClientScriptState): void => {
    field_7157.field_4054.method_2450();
};

// 831 obf: bootstrap.re._sxj._bcq
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = WorldMapAreas.method_3224(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = var2.method_3212()!.pack();
    }
};

// 831 obf: bootstrap.re._sxl._bcq
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = WorldMapAreas.method_3224(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_639[arg0.field_640++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_639[arg0.field_640++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 831 obf: bootstrap.re._sxm._bcq
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = WorldMapAreas.method_3224(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_639[arg0.field_640++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_639[arg0.field_640++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_639[arg0.field_640++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_639[arg0.field_640++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 831 obf: bootstrap.re._sxr._bcq
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = WorldMapAreas.method_3224(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var2.method_3215();
    }
};

// 831 obf: bootstrap.re._syc._bcq
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_7157.sceneManager.method_1811();
    arg0.field_639[arg0.field_640++] =
        var1 !== null ? (var1 as typeof var1 & { method_2429: () => { method_3210: () => number } }).method_2429().method_3210() : -1;
};

// 831 obf: bootstrap.re._sya._bcq
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7157.field_1946.method_1483(Js5ConfigGroup_.field_1293.field_1267, var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    const var3 = field_7157.field_4054.method_2439(var1);
    arg0.field_639[arg0.field_640++] = var3 ? 0 : 1;
};

// 831 obf: bootstrap.re._sxz._bcq
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7157.field_4054.method_2441(var1);
    arg0.field_639[arg0.field_640++] = var2 ? 0 : 1;
};

// 831 obf: bootstrap.re._sxx._bcq
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7157.field_4054.method_2437() ? 0 : 1;
};

// 831 obf: bootstrap.re._rrw._bcq
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_7157.field_4054.method_2451(var1, var2);
};

// 831 obf: bootstrap.re._swy._bcq
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 < 0 || var1 > 2) {
        arg0.field_639[arg0.field_640++] = 0;
        return;
    }
    arg0.field_639[arg0.field_640++] = field_7157.field_4054.method_2452(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._rry._bcq
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    if (!field_7157.field_4054.method_2453(var1, var2)) {
        return;
    }
};

// 831 obf: bootstrap.re._swz._bcq
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    let var2 = field_7157.field_4054.method_2454(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_639[arg0.field_640++] = var2 ? 1 : 0;
};

// 831 obf: bootstrap.re._sxv._bcq
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_639[--arg0.field_640]);
    const var2 = (field_7157.sceneManager.method_1811() as { method_2429: () => { method_2430: (arg0: CoordGrid) => unknown } })
        .method_2429()
        .method_2430(var1);
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { field_1989: number }).field_1989;
    }
};

// 831 obf: bootstrap.re._sxd._bcq
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_639[--arg0.field_640];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_3222 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3222>) &
            typeof WorldMapAreas.method_3222
    )(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var2.method_3210();
    }
};

// 831 obf: bootstrap.re._sxf._bcq
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = WorldMapAreas.method_3224(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    if (var2 === undefined || var2.method_2161() === undefined) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = var2.method_2161()!;
    }
};

// 831 obf: bootstrap.re._sxg._bcq
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('497 ');
};

// 831 obf: bootstrap.re._sxw._bcq
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('498 ');
};

// 831 obf: bootstrap.re._sxu._bcq
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('499 ');
};

// 831 obf: bootstrap.re._sxb._bcq
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('500 ');
};

// 831 obf: bootstrap.re._sxt._bcq
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7157.field_4054.method_815() ? 1 : 0;
};

// 831 obf: bootstrap.re._rsh._bcq
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('501 ');
};

// 831 obf: bootstrap.re._rsf._bcq
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('502 ');
};

// 831 obf: bootstrap.re._tmb._bcq
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('503 ');
};

// 831 obf: bootstrap.re._tma._bcq
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('504 ');
};

// 831 obf: bootstrap.re._sxo._bcq
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_7157.field_4054.method_2463();
    if (var1 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var1.field_2913 as number;
        arg0.field_639[arg0.field_640++] = var1.field_2914 as number;
    }
};

// 831 obf: bootstrap.re._sxn._bcq
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_7157.field_4054.method_2462();
    if (var1 === undefined) {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = -1;
    } else {
        arg0.field_639[arg0.field_640++] = var1.field_2913 as number;
        arg0.field_639[arg0.field_640++] = var1.field_2914 as number;
    }
};

// 831 obf: bootstrap.re._rse._bcq
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    method_5410(var1);
};

// 831 obf: bootstrap.re._rsi._bcq
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    let var2: CoordGrid | number = arg0.field_639[arg0.field_640 + 1];
    var2 = new CoordGrid(var2);
    method_5410(var1, var2);
};

// 831 obf: bootstrap.re._rsm._bcq
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    let var2: CoordGrid | number = arg0.field_639[arg0.field_640 + 1];
    var2 = new CoordGrid(var2);
    method_5410(var1, var2);
};

// 831 obf: bootstrap.jk.c
method_5410 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_7157.field_2255.method_2744();
    let var2 = field_7157.sceneManager.method_3513(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_7157.sceneManager.method_3514(arg1);
    }
    if (!var2) {
        if (!field_7157.sceneManager.method_3508(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_7157.sceneManager.method_3065(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_7157.sceneManager.method_1811();
    (var3 as { method_3481: (arg0: boolean) => void }).method_3481(true);
    (var3 as { method_2851: (arg0: boolean) => void }).method_2851(true);
    const var4 = WorldMapAreas.method_3224(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2744: () => unknown }).method_2744();
    (var5 as { method_585: (arg0: number, arg1: number) => void }).method_585(var4.method_3213(), 0);
    field_7157.field_4054.method_1642(
        var3 as { method_3481: (arg0: boolean) => void; method_2851: (arg0: boolean) => void; method_2744: () => { method_585: unknown } }
    );
};
