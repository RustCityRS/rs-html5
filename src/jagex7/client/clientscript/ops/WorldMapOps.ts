import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 854 obf: bootstrap.brs.c
let method_4770: (arg0: number, arg1?: CoordGrid) => void;

// 854 obf: bootstrap.brs.a
let field_5940: {
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_2511: () => void;
        method_2512: () => void;
        method_2513: () => unknown;
        method_2514: () => void;
        method_2308: () => unknown;
        method_2515: (arg0: number, arg1: boolean) => boolean;
        method_2516: (arg0: CoordGrid) => boolean;
        method_2517: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_2518: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 854 obf: bootstrap._cpf
    field_3210: {
        method_2486: () => void;
        method_2475: (arg0: number) => void;
        method_2476: (arg0: number) => void;
        method_2477: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_2473: (arg0: unknown, arg1: unknown) => void;
        method_2474: (arg0: unknown) => unknown;
        method_2488: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_2469: (arg0: number, arg1: boolean) => void;
        method_2471: (arg0: number, arg1: boolean) => void;
        method_2467: (arg0: boolean) => void;
        method_2495: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_2491: (arg0: unknown) => void;
        method_2492: (arg0: unknown) => unknown;
        method_2478: (arg0: unknown) => void;
        field_3153: unknown;
        method_2479: (arg0: unknown) => void;
        field_3152: unknown;
        method_2480: (arg0: boolean) => void;
        method_2481: () => void;
        method_2470: (arg0: number) => unknown;
        method_2472: (arg0: number) => unknown;
        method_2468: () => unknown;
        method_2482: (arg0: number, arg1: boolean) => void;
        method_2483: (arg0: number) => unknown;
        method_2484: (arg0: number, arg1: boolean) => unknown;
        method_2485: (arg0: number) => boolean;
        method_587: () => unknown;
        method_2494: () => { field_3148: unknown; field_3149: unknown };
        method_2493: () => { field_3148: unknown; field_3149: unknown };
        method_1451: (arg0: {
            method_2199: (arg0: boolean) => void;
            method_1950: (arg0: boolean) => void;
            method_2194: () => { method_688: unknown };
        }) => void;
    };
    // 854 obf: bootstrap._iv
    field_1662: { method_1522: (arg0: number, arg1: number) => unknown };
    // 854 obf: bootstrap._coq
    field_2582: { method_2194: () => unknown };
};
// 854 obf: bootstrap.brs.b
// 854 obf: bootstrap.brs
export class WorldMapOps {
    private constructor() {}

    // 854 obf: bootstrap.brs._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._clo
        sceneManager: {
            method_2511: () => void;
            method_2512: () => void;
            method_2513: () => unknown;
            method_2514: () => void;
            method_2308: () => unknown;
            method_2515: (arg0: number, arg1: boolean) => boolean;
            method_2516: (arg0: CoordGrid) => boolean;
            method_2517: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_2518: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 854 obf: bootstrap._cpf
        field_3210: {
            method_2486: () => void;
            method_2475: (arg0: number) => void;
            method_2476: (arg0: number) => void;
            method_2477: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_2473: (arg0: unknown, arg1: unknown) => void;
            method_2474: (arg0: unknown) => unknown;
            method_2488: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_2469: (arg0: number, arg1: boolean) => void;
            method_2471: (arg0: number, arg1: boolean) => void;
            method_2467: (arg0: boolean) => void;
            method_2495: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_2491: (arg0: unknown) => void;
            method_2492: (arg0: unknown) => unknown;
            method_2478: (arg0: unknown) => void;
            field_3153: unknown;
            method_2479: (arg0: unknown) => void;
            field_3152: unknown;
            method_2480: (arg0: boolean) => void;
            method_2481: () => void;
            method_2470: (arg0: number) => unknown;
            method_2472: (arg0: number) => unknown;
            method_2468: () => unknown;
            method_2482: (arg0: number, arg1: boolean) => void;
            method_2483: (arg0: number) => unknown;
            method_2484: (arg0: number, arg1: boolean) => unknown;
            method_2485: (arg0: number) => boolean;
            method_587: () => unknown;
            method_2494: () => { field_3148: unknown; field_3149: unknown };
            method_2493: () => { field_3148: unknown; field_3149: unknown };
            method_1451: (arg0: {
                method_2199: (arg0: boolean) => void;
                method_1950: (arg0: boolean) => void;
                method_2194: () => { method_688: unknown };
            }) => void;
        };
        // 854 obf: bootstrap._iv
        field_1662: { method_1522: (arg0: number, arg1: number) => unknown };
        // 854 obf: bootstrap._coq
        field_2582: { method_2194: () => unknown };
    }): void {
        field_5940 = arg0;
    }
}

// 854 obf: bootstrap.zv._ruj._bcb
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1494 ');
};

// 854 obf: bootstrap.zv._rts._bcb
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1495 ');
};

// 854 obf: bootstrap.zv._syf._bcb
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1496 ');
};

// 854 obf: bootstrap.zv._rtg._bcb
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (WorldMapAreas.getAreaByID(var1) === undefined) {
        throw new Error('1497 ' + var1 + '1497 ');
    }
    field_5940.sceneManager.method_2511();
    method_4770(var1);
};

// 854 obf: bootstrap.zv._rti._bcb
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_5940.sceneManager.method_2512();
    let var1 = field_5940.sceneManager.method_2513();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_1498: () => { method_2506: () => void } }[])[var2].method_1498().method_2506();
    }
    field_5940.sceneManager.method_2514();
    var1 = field_5940.sceneManager.method_2513();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_1950: (arg0: boolean) => void }[])[var3].method_1950(false);
    }
    field_5940.field_3210.method_2486();
};

// 854 obf: bootstrap.zv._sxo._bcb
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5940.sceneManager.method_2308();
    if (var1 !== null && (var1 as typeof var1 & { method_1987: () => unknown }).method_1987()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._rtr._bcb
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 5;
    const var1 = arg0.field_2643[arg0.field_2644] / 100;
    const var2 = arg0.field_2643[arg0.field_2644 + 1] / 100;
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    const var6 = field_5940.sceneManager.method_2308();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_2203: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_2203(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 854 obf: bootstrap.zv._rtj._bcb
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 854 obf: bootstrap.zv._sxq._bcb
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 === 0) {
        arg0.field_2643[arg0.field_2644++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.field_2643[arg0.field_2644++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.field_2643[arg0.field_2644++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
    }
};

// 854 obf: bootstrap.zv._rtm._bcb
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 === MapOverlayManager.field_3154) {
        field_5940.field_3210.method_2475(var2);
    } else if (var1 === MapOverlayManager.field_3155) {
        field_5940.field_3210.method_2476(var2);
    } else if (var1 === MapOverlayManager.field_3156) {
        field_5940.field_3210.method_2477(var2);
    }
};

// 854 obf: bootstrap.zv._sxt._bcb
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_3154) {
        var2 = field_5940.field_3210.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_3155) {
        var2 = field_5940.field_3210.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_3156) {
        var2 = field_5940.field_3210.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var2 as number;
    }
};

// 854 obf: bootstrap.zv._rtl._bcb
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    field_5940.field_3210.method_2473(var1, var2);
};

// 854 obf: bootstrap.zv._sxr._bcb
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = field_5940.field_3210.method_2474(var1) as number;
};

// 854 obf: bootstrap.zv._sxp._bcb
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = field_5940.sceneManager.method_2308();
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    const var4 = arg0.field_2643[arg0.field_2644 + 2];
    let var5 = field_5940.field_3210.method_2488(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_2645[arg0.field_2646++] = var5 as string;
};

// 854 obf: bootstrap.zv._sxu._bcb
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644] * MapConstants.field_982;
    const var2 = arg0.field_2643[arg0.field_2644 + 1] * MapConstants.field_982;
    const var3 = MapOverlayManager.method_2487(var1, 0, var2);
    arg0.field_2643[arg0.field_2644++] = Math.floor(var3.x);
    arg0.field_2643[arg0.field_2644++] = Math.floor(var3.y);
};

// 854 obf: bootstrap.zv._syo._bcb
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_2644 -= 2;
    let var2 = false;
    var1 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.getAreasByCoord as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.getAreasByCoord>) &
            typeof WorldMapAreas.getAreasByCoord
    )(var1);
    if (var4 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_2500() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._ruh._bcb
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 0;
    const var3 = field_5940.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_5940.field_3210.method_2469(var1, var2);
};

// 854 obf: bootstrap.zv._ruf._bcb
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 0;
    field_5940.field_3210.method_2471(var1, var2);
};

// 854 obf: bootstrap.zv._rud._bcb
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644] === 0;
    field_5940.field_3210.method_2467(var1);
};

// 854 obf: bootstrap.zv._szi._bcb
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = field_5940.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_2643[arg0.field_2644 + 1]);
    const var4 = field_5940.field_3210.method_2495(var2, var3);
    if (var4 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var4.pack();
    }
};

// 854 obf: bootstrap.zv._rua._bcb
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5940.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    field_5940.field_3210.method_2491(var1);
};

// 854 obf: bootstrap.zv._rue._bcb
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5940.field_3210.method_2492(var1);
};

// 854 obf: bootstrap.zv._tnf._bcb
ClientScriptOpCode._worldmap_setflashloops.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5940.field_3210.method_2478(var1);
};

// 854 obf: bootstrap.zv._tnh._bcb
ClientScriptOpCode._worldmap_setflashloops_default.execute = (arg0?: ClientScriptState): void => {
    field_5940.field_3210.method_2478(field_5940.field_3210.field_3153);
};

// 854 obf: bootstrap.zv._tnj._bcb
ClientScriptOpCode._worldmap_setflashtics.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5940.field_3210.method_2479(var1);
};

// 854 obf: bootstrap.zv._tnk._bcb
ClientScriptOpCode._worldmap_setflashtics_default.execute = (arg0?: ClientScriptState): void => {
    field_5940.field_3210.method_2479(field_5940.field_3210.field_3152);
};

// 854 obf: bootstrap.zv._tnm._bcb
ClientScriptOpCode._worldmap_perpetualflash.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644] === 1;
    field_5940.field_3210.method_2480(var1);
};

// 854 obf: bootstrap.zv._tnn._bcb
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = (arg0?: ClientScriptState): void => {
    field_5940.field_3210.method_2481();
};

// 854 obf: bootstrap.zv._syh._bcb
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = var2.method_2502()!.pack();
    }
};

// 854 obf: bootstrap.zv._syj._bcb
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 854 obf: bootstrap.zv._syk._bcb
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_2643[arg0.field_2644++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 854 obf: bootstrap.zv._syq._bcb
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var2.method_2505();
    }
};

// 854 obf: bootstrap.zv._szg._bcb
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5940.sceneManager.method_2308();
    arg0.field_2643[arg0.field_2644++] =
        var1 !== null ? (var1 as typeof var1 & { method_1498: () => { method_2500: () => number } }).method_1498().method_2500() : -1;
};

// 854 obf: bootstrap.zv._sze._bcb
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5940.field_1662.method_1522(Js5ConfigGroup_.field_613.field_587, var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    const var3 = field_5940.field_3210.method_2470(var1);
    arg0.field_2643[arg0.field_2644++] = var3 ? 0 : 1;
};

// 854 obf: bootstrap.zv._szc._bcb
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5940.field_3210.method_2472(var1);
    arg0.field_2643[arg0.field_2644++] = var2 ? 0 : 1;
};

// 854 obf: bootstrap.zv._sza._bcb
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5940.field_3210.method_2468() ? 0 : 1;
};

// 854 obf: bootstrap.zv._rtn._bcb
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_5940.field_3210.method_2482(var1, var2);
};

// 854 obf: bootstrap.zv._sxw._bcb
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 < 0 || var1 > 2) {
        arg0.field_2643[arg0.field_2644++] = 0;
        return;
    }
    arg0.field_2643[arg0.field_2644++] = field_5940.field_3210.method_2483(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._rtp._bcb
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    if (!field_5940.field_3210.method_2484(var1, var2)) {
        return;
    }
};

// 854 obf: bootstrap.zv._sxx._bcb
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    let var2 = field_5940.field_3210.method_2485(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_2643[arg0.field_2644++] = var2 ? 1 : 0;
};

// 854 obf: bootstrap.zv._syw._bcb
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_2643[--arg0.field_2644]);
    const var2 = (field_5940.sceneManager.method_2308() as { method_1498: () => { method_2465: (arg0: CoordGrid) => unknown } })
        .method_1498()
        .method_2465(var1);
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { field_948: number }).field_948;
    }
};

// 854 obf: bootstrap.zv._sya._bcb
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_2643[--arg0.field_2644];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.getAreaByCoord as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.getAreaByCoord>) &
            typeof WorldMapAreas.getAreaByCoord
    )(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var2.method_2500();
    }
};

// 854 obf: bootstrap.zv._syc._bcb
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    if (var2 === undefined || var2.method_2501() === undefined) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = var2.method_2501()!;
    }
};

// 854 obf: bootstrap.zv._sye._bcb
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1498 ');
};

// 854 obf: bootstrap.zv._syy._bcb
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1499 ');
};

// 854 obf: bootstrap.zv._syu._bcb
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1500 ');
};

// 854 obf: bootstrap.zv._sxz._bcb
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1501 ');
};

// 854 obf: bootstrap.zv._sys._bcb
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5940.field_3210.method_587() ? 1 : 0;
};

// 854 obf: bootstrap.zv._rtx._bcb
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1502 ');
};

// 854 obf: bootstrap.zv._rtv._bcb
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1503 ');
};

// 854 obf: bootstrap.zv._tne._bcb
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1504 ');
};

// 854 obf: bootstrap.zv._tnd._bcb
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1505 ');
};

// 854 obf: bootstrap.zv._syn._bcb
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5940.field_3210.method_2494();
    if (var1 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var1.field_3148 as number;
        arg0.field_2643[arg0.field_2644++] = var1.field_3149 as number;
    }
};

// 854 obf: bootstrap.zv._syl._bcb
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5940.field_3210.method_2493();
    if (var1 === undefined) {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = -1;
    } else {
        arg0.field_2643[arg0.field_2644++] = var1.field_3148 as number;
        arg0.field_2643[arg0.field_2644++] = var1.field_3149 as number;
    }
};

// 854 obf: bootstrap.zv._rtt._bcb
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    method_4770(var1);
};

// 854 obf: bootstrap.zv._rtz._bcb
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    let var2: CoordGrid | number = arg0.field_2643[arg0.field_2644 + 1];
    var2 = new CoordGrid(var2);
    method_4770(var1, var2);
};

// 854 obf: bootstrap.zv._rub._bcb
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    let var2: CoordGrid | number = arg0.field_2643[arg0.field_2644 + 1];
    var2 = new CoordGrid(var2);
    method_4770(var1, var2);
};

// 854 obf: bootstrap.brs.c
method_4770 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_5940.field_2582.method_2194();
    let var2 = field_5940.sceneManager.method_2515(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_5940.sceneManager.method_2516(arg1);
    }
    if (!var2) {
        if (!field_5940.sceneManager.method_2517(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_5940.sceneManager.method_2518(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_5940.sceneManager.method_2308();
    (var3 as { method_2199: (arg0: boolean) => void }).method_2199(true);
    (var3 as { method_1950: (arg0: boolean) => void }).method_1950(true);
    const var4 = WorldMapAreas.getAreaByID(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2194: () => unknown }).method_2194();
    (var5 as { method_688: (arg0: number, arg1: number) => void }).method_688(var4.method_2503(), 0);
    field_5940.field_3210.method_1451(
        var3 as { method_2199: (arg0: boolean) => void; method_1950: (arg0: boolean) => void; method_2194: () => { method_688: unknown } }
    );
};
