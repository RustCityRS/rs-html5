import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 855 obf: bootstrap.bjy.c
let method_5088: (arg0: number, arg1?: CoordGrid) => void;

// 855 obf: bootstrap.bjy.a
let field_6515: {
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_3749: () => void;
        method_3750: () => void;
        method_3751: () => unknown;
        method_3752: () => void;
        method_1323: () => unknown;
        method_3753: (arg0: number, arg1: boolean) => boolean;
        method_3754: (arg0: CoordGrid) => boolean;
        method_3755: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_2374: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 855 obf: bootstrap._cof
    field_1635: {
        method_3734: () => void;
        method_3723: (arg0: number) => void;
        method_3724: (arg0: number) => void;
        method_3725: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_3721: (arg0: unknown, arg1: unknown) => void;
        method_3722: (arg0: unknown) => unknown;
        method_3736: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_3717: (arg0: number, arg1: boolean) => void;
        method_3719: (arg0: number, arg1: boolean) => void;
        method_3715: (arg0: boolean) => void;
        method_3741: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_3737: (arg0: unknown) => void;
        method_3738: (arg0: unknown) => unknown;
        method_3726: (arg0: unknown) => void;
        field_3823: unknown;
        method_3727: (arg0: unknown) => void;
        field_3822: unknown;
        method_3728: (arg0: boolean) => void;
        method_3729: () => void;
        method_3718: (arg0: number) => unknown;
        method_3720: (arg0: number) => unknown;
        method_3716: () => unknown;
        method_3730: (arg0: number, arg1: boolean) => void;
        method_3731: (arg0: number) => unknown;
        method_3732: (arg0: number, arg1: boolean) => unknown;
        method_3733: (arg0: number) => boolean;
        method_233: () => unknown;
        method_3740: () => { field_3818: unknown; field_3819: unknown };
        method_3739: () => { field_3818: unknown; field_3819: unknown };
        method_1815: (arg0: {
            method_3756: (arg0: boolean) => void;
            method_2299: (arg0: boolean) => void;
            method_2387: () => { method_604: unknown };
        }) => void;
    };
    // 855 obf: bootstrap._il
    field_1634: { method_1317: (arg0: number, arg1: number) => unknown };
    // 855 obf: bootstrap._cnr
    field_2774: { method_2387: () => unknown };
};
// 855 obf: bootstrap.bjy.b
// 855 obf: bootstrap.bjy
export class WorldMapOps {
    private constructor() {}

    // 855 obf: bootstrap.bjy._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ckv
        sceneManager: {
            method_3749: () => void;
            method_3750: () => void;
            method_3751: () => unknown;
            method_3752: () => void;
            method_1323: () => unknown;
            method_3753: (arg0: number, arg1: boolean) => boolean;
            method_3754: (arg0: CoordGrid) => boolean;
            method_3755: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_2374: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 855 obf: bootstrap._cof
        field_1635: {
            method_3734: () => void;
            method_3723: (arg0: number) => void;
            method_3724: (arg0: number) => void;
            method_3725: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_3721: (arg0: unknown, arg1: unknown) => void;
            method_3722: (arg0: unknown) => unknown;
            method_3736: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_3717: (arg0: number, arg1: boolean) => void;
            method_3719: (arg0: number, arg1: boolean) => void;
            method_3715: (arg0: boolean) => void;
            method_3741: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_3737: (arg0: unknown) => void;
            method_3738: (arg0: unknown) => unknown;
            method_3726: (arg0: unknown) => void;
            field_3823: unknown;
            method_3727: (arg0: unknown) => void;
            field_3822: unknown;
            method_3728: (arg0: boolean) => void;
            method_3729: () => void;
            method_3718: (arg0: number) => unknown;
            method_3720: (arg0: number) => unknown;
            method_3716: () => unknown;
            method_3730: (arg0: number, arg1: boolean) => void;
            method_3731: (arg0: number) => unknown;
            method_3732: (arg0: number, arg1: boolean) => unknown;
            method_3733: (arg0: number) => boolean;
            method_233: () => unknown;
            method_3740: () => { field_3818: unknown; field_3819: unknown };
            method_3739: () => { field_3818: unknown; field_3819: unknown };
            method_1815: (arg0: {
                method_3756: (arg0: boolean) => void;
                method_2299: (arg0: boolean) => void;
                method_2387: () => { method_604: unknown };
            }) => void;
        };
        // 855 obf: bootstrap._il
        field_1634: { method_1317: (arg0: number, arg1: number) => unknown };
        // 855 obf: bootstrap._cnr
        field_2774: { method_2387: () => unknown };
    }): void {
        field_6515 = arg0;
    }
}

// 855 obf: bootstrap.cbk._rtn._bbz
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1285 ');
};

// 855 obf: bootstrap.cbk._rsy._bbz
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1286 ');
};

// 855 obf: bootstrap.cbk._sxw._bbz
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1287 ');
};

// 855 obf: bootstrap.cbk._rsp._bbz
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (WorldMapAreas.method_3588(var1) === undefined) {
        throw new Error('1288 ' + var1 + '1288 ');
    }
    field_6515.sceneManager.method_3749();
    method_5088(var1);
};

// 855 obf: bootstrap.cbk._rsq._bbz
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_6515.sceneManager.method_3750();
    let var1 = field_6515.sceneManager.method_3751();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_2577: () => { method_2790: () => void } }[])[var2].method_2577().method_2790();
    }
    field_6515.sceneManager.method_3752();
    var1 = field_6515.sceneManager.method_3751();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_2299: (arg0: boolean) => void }[])[var3].method_2299(false);
    }
    field_6515.field_1635.method_3734();
};

// 855 obf: bootstrap.cbk._sxe._bbz
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6515.sceneManager.method_1323();
    if (var1 !== null && (var1 as typeof var1 & { method_1324: () => unknown }).method_1324()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._rsx._bbz
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 5;
    const var1 = arg0.field_2758[arg0.field_2759] / 100;
    const var2 = arg0.field_2758[arg0.field_2759 + 1] / 100;
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    const var6 = field_6515.sceneManager.method_1323();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_3757: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_3757(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 855 obf: bootstrap.cbk._rsr._bbz
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 855 obf: bootstrap.cbk._sxi._bbz
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 === 0) {
        arg0.field_2758[arg0.field_2759++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.field_2758[arg0.field_2759++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.field_2758[arg0.field_2759++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
    }
};

// 855 obf: bootstrap.cbk._rsu._bbz
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 === MapOverlayManager.field_3824) {
        field_6515.field_1635.method_3723(var2);
    } else if (var1 === MapOverlayManager.field_3825) {
        field_6515.field_1635.method_3724(var2);
    } else if (var1 === MapOverlayManager.field_3826) {
        field_6515.field_1635.method_3725(var2);
    }
};

// 855 obf: bootstrap.cbk._sxl._bbz
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_3824) {
        var2 = field_6515.field_1635.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_3825) {
        var2 = field_6515.field_1635.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_3826) {
        var2 = field_6515.field_1635.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var2 as number;
    }
};

// 855 obf: bootstrap.cbk._rss._bbz
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    field_6515.field_1635.method_3721(var1, var2);
};

// 855 obf: bootstrap.cbk._sxj._bbz
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = field_6515.field_1635.method_3722(var1) as number;
};

// 855 obf: bootstrap.cbk._sxg._bbz
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = field_6515.sceneManager.method_1323();
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    const var4 = arg0.field_2758[arg0.field_2759 + 2];
    let var5 = field_6515.field_1635.method_3736(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_2760[arg0.field_2761++] = var5 as string;
};

// 855 obf: bootstrap.cbk._sxm._bbz
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759] * MapConstants.field_1418;
    const var2 = arg0.field_2758[arg0.field_2759 + 1] * MapConstants.field_1418;
    const var3 = MapOverlayManager.method_3735(var1, 0, var2);
    arg0.field_2758[arg0.field_2759++] = Math.floor(var3.x);
    arg0.field_2758[arg0.field_2759++] = Math.floor(var3.y);
};

// 855 obf: bootstrap.cbk._syf._bbz
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_2759 -= 2;
    let var2 = false;
    var1 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_3585 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3585>) &
            typeof WorldMapAreas.method_3585
    )(var1);
    if (var4 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_2784() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._rtl._bbz
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 0;
    const var3 = field_6515.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6515.field_1635.method_3717(var1, var2);
};

// 855 obf: bootstrap.cbk._rtk._bbz
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 0;
    field_6515.field_1635.method_3719(var1, var2);
};

// 855 obf: bootstrap.cbk._rth._bbz
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759] === 0;
    field_6515.field_1635.method_3715(var1);
};

// 855 obf: bootstrap.cbk._syw._bbz
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = field_6515.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_2758[arg0.field_2759 + 1]);
    const var4 = field_6515.field_1635.method_3741(var2, var3);
    if (var4 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var4.pack();
    }
};

// 855 obf: bootstrap.cbk._rtf._bbz
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6515.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    field_6515.field_1635.method_3737(var1);
};

// 855 obf: bootstrap.cbk._rti._bbz
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6515.field_1635.method_3738(var1);
};

// 855 obf: bootstrap.cbk._tmo._bbz
ClientScriptOpCode._worldmap_setflashloops.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6515.field_1635.method_3726(var1);
};

// 855 obf: bootstrap.cbk._tmr._bbz
ClientScriptOpCode._worldmap_setflashloops_default.execute = (arg0?: ClientScriptState): void => {
    field_6515.field_1635.method_3726(field_6515.field_1635.field_3823);
};

// 855 obf: bootstrap.cbk._tms._bbz
ClientScriptOpCode._worldmap_setflashtics.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6515.field_1635.method_3727(var1);
};

// 855 obf: bootstrap.cbk._tmt._bbz
ClientScriptOpCode._worldmap_setflashtics_default.execute = (arg0?: ClientScriptState): void => {
    field_6515.field_1635.method_3727(field_6515.field_1635.field_3822);
};

// 855 obf: bootstrap.cbk._tmv._bbz
ClientScriptOpCode._worldmap_perpetualflash.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759] === 1;
    field_6515.field_1635.method_3728(var1);
};

// 855 obf: bootstrap.cbk._tmx._bbz
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = (arg0?: ClientScriptState): void => {
    field_6515.field_1635.method_3729();
};

// 855 obf: bootstrap.cbk._sxx._bbz
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = WorldMapAreas.method_3588(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = var2.method_2786()!.pack();
    }
};

// 855 obf: bootstrap.cbk._sxz._bbz
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = WorldMapAreas.method_3588(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 855 obf: bootstrap.cbk._sya._bbz
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = WorldMapAreas.method_3588(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_2758[arg0.field_2759++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 855 obf: bootstrap.cbk._syg._bbz
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = WorldMapAreas.method_3588(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var2.method_2789();
    }
};

// 855 obf: bootstrap.cbk._syu._bbz
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6515.sceneManager.method_1323();
    arg0.field_2758[arg0.field_2759++] =
        var1 !== null ? (var1 as typeof var1 & { method_2577: () => { method_2784: () => number } }).method_2577().method_2784() : -1;
};

// 855 obf: bootstrap.cbk._sys._bbz
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6515.field_1634.method_1317(Js5ConfigGroup_.field_356.field_330, var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    const var3 = field_6515.field_1635.method_3718(var1);
    arg0.field_2758[arg0.field_2759++] = var3 ? 0 : 1;
};

// 855 obf: bootstrap.cbk._syr._bbz
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6515.field_1635.method_3720(var1);
    arg0.field_2758[arg0.field_2759++] = var2 ? 0 : 1;
};

// 855 obf: bootstrap.cbk._syp._bbz
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6515.field_1635.method_3716() ? 0 : 1;
};

// 855 obf: bootstrap.cbk._rsv._bbz
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_6515.field_1635.method_3730(var1, var2);
};

// 855 obf: bootstrap.cbk._sxo._bbz
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 < 0 || var1 > 2) {
        arg0.field_2758[arg0.field_2759++] = 0;
        return;
    }
    arg0.field_2758[arg0.field_2759++] = field_6515.field_1635.method_3731(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rsw._bbz
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    if (!field_6515.field_1635.method_3732(var1, var2)) {
        return;
    }
};

// 855 obf: bootstrap.cbk._sxq._bbz
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    let var2 = field_6515.field_1635.method_3733(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_2758[arg0.field_2759++] = var2 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._syl._bbz
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_2758[--arg0.field_2759]);
    const var2 = (field_6515.sceneManager.method_1323() as { method_2577: () => { method_2793: (arg0: CoordGrid) => unknown } })
        .method_2577()
        .method_2793(var1);
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { field_1636: number }).field_1636;
    }
};

// 855 obf: bootstrap.cbk._sxs._bbz
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_2758[--arg0.field_2759];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_3586 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_3586>) &
            typeof WorldMapAreas.method_3586
    )(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var2.method_2784();
    }
};

// 855 obf: bootstrap.cbk._sxt._bbz
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = WorldMapAreas.method_3588(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    if (var2 === undefined || var2.method_2760() === undefined) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = var2.method_2760()!;
    }
};

// 855 obf: bootstrap.cbk._sxv._bbz
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1289 ');
};

// 855 obf: bootstrap.cbk._syn._bbz
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1290 ');
};

// 855 obf: bootstrap.cbk._syk._bbz
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1291 ');
};

// 855 obf: bootstrap.cbk._sxr._bbz
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1292 ');
};

// 855 obf: bootstrap.cbk._syi._bbz
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6515.field_1635.method_233() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._rtc._bbz
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1293 ');
};

// 855 obf: bootstrap.cbk._rtb._bbz
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1294 ');
};

// 855 obf: bootstrap.cbk._tmn._bbz
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1295 ');
};

// 855 obf: bootstrap.cbk._tmm._bbz
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1296 ');
};

// 855 obf: bootstrap.cbk._syd._bbz
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6515.field_1635.method_3740();
    if (var1 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var1.field_3818 as number;
        arg0.field_2758[arg0.field_2759++] = var1.field_3819 as number;
    }
};

// 855 obf: bootstrap.cbk._syc._bbz
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6515.field_1635.method_3739();
    if (var1 === undefined) {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = -1;
    } else {
        arg0.field_2758[arg0.field_2759++] = var1.field_3818 as number;
        arg0.field_2758[arg0.field_2759++] = var1.field_3819 as number;
    }
};

// 855 obf: bootstrap.cbk._rsz._bbz
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    method_5088(var1);
};

// 855 obf: bootstrap.cbk._rtd._bbz
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    let var2: CoordGrid | number = arg0.field_2758[arg0.field_2759 + 1];
    var2 = new CoordGrid(var2);
    method_5088(var1, var2);
};

// 855 obf: bootstrap.cbk._rtg._bbz
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    let var2: CoordGrid | number = arg0.field_2758[arg0.field_2759 + 1];
    var2 = new CoordGrid(var2);
    method_5088(var1, var2);
};

// 855 obf: bootstrap.bjy.c
method_5088 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_6515.field_2774.method_2387();
    let var2 = field_6515.sceneManager.method_3753(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_6515.sceneManager.method_3754(arg1);
    }
    if (!var2) {
        if (!field_6515.sceneManager.method_3755(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_6515.sceneManager.method_2374(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_6515.sceneManager.method_1323();
    (var3 as { method_3756: (arg0: boolean) => void }).method_3756(true);
    (var3 as { method_2299: (arg0: boolean) => void }).method_2299(true);
    const var4 = WorldMapAreas.method_3588(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2387: () => unknown }).method_2387();
    (var5 as { method_604: (arg0: number, arg1: number) => void }).method_604(var4.method_2787(), 0);
    field_6515.field_1635.method_1815(
        var3 as { method_3756: (arg0: boolean) => void; method_2299: (arg0: boolean) => void; method_2387: () => { method_604: unknown } }
    );
};
