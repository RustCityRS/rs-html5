import type { MainLogicManager } from '../../logic/MainLogicManager';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 858 obf: bootstrap.dj.c
let method_3872: (arg0: number, arg1?: number | CoordGrid) => void;

// 858 obf: bootstrap.dj.a
let field_4515: {
    // 858 obf: bootstrap._cmi
    sceneManager: {
        saveActiveWorldIndex: () => void;
        restoreActiveWorldIndex: () => void;
        getWorlds: () => unknown;
        destroyWorldMapWorlds: () => void;
        getActiveWorld: () => unknown;
        setActiveWorldByAreaID: (arg0: number, arg1: boolean) => boolean;
        setActiveWorldByCoord: (arg0: number | CoordGrid) => boolean;
        method_2062: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        createWorldFromWorldArea: (arg0: number | CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 858 obf: bootstrap._cpr
    mapOverlayManager: {
        method_2515: () => void;
        setTextFontIDSmall: (arg0: number) => void;
        setTextFontIDMedium: (arg0: number) => void;
        setTextFontIDLarge: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        setCategoryPriority: (arg0: number, arg1: number) => void;
        getCategoryPriority: (arg0: number) => number;
        method_2517: (arg0: number, arg1: number, arg2: number) => unknown;
        setDisableElement: (arg0: number, arg1: boolean) => void;
        setDisableElementCategory: (arg0: number, arg1: boolean) => void;
        setDisableElements: (arg0: boolean) => void;
        findNearestElement: (arg0: unknown, arg1: CoordGrid) => { pack: () => unknown };
        flashElement: (arg0: number) => void;
        flashElementCategory: (arg0: number) => unknown;
        setFlashLoops: (arg0: unknown) => void;
        defaultFlashLoops: unknown;
        setFlashTics: (arg0: unknown) => void;
        defaultFlashTics: unknown;
        setPerpetualFlash: (arg0: boolean) => void;
        stopCurrentFlashes: () => void;
        getDisableElement: (arg0: number) => unknown;
        getDisableElementCategory: (arg0: number) => unknown;
        getDisableElements: () => unknown;
        setDisableTextSize: (arg0: number, arg1: boolean) => void;
        getDisableTextSize: (arg0: number) => unknown;
        setDisableType: (arg0: number, arg1: boolean) => unknown;
        getDisableType: (arg0: number) => boolean;
        isLoaded: () => unknown;
        method_2520: () => { field_2071: unknown; field_2072: unknown };
        method_2519: () => { field_2071: unknown; field_2072: unknown };
        setWorld: (arg0: {
            setWorldMapWorld: (arg0: boolean) => void;
            method_1398: (arg0: boolean) => void;
            method_1433: () => { method_437: unknown };
        }) => void;
    };
    // 858 obf: bootstrap._ib
    configProvider: { getConfigType: (arg0: number, arg1: number) => unknown };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
};
// 858 obf: bootstrap.dj.b
// 858 obf: bootstrap.dj
export class WorldMapOps {
    private constructor() {}

    // 858 obf: bootstrap.dj._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cmi
        sceneManager: {
            saveActiveWorldIndex: () => void;
            restoreActiveWorldIndex: () => void;
            getWorlds: () => unknown;
            destroyWorldMapWorlds: () => void;
            getActiveWorld: () => unknown;
            setActiveWorldByAreaID: (arg0: number, arg1: boolean) => boolean;
            setActiveWorldByCoord: (arg0: number | CoordGrid) => boolean;
            method_2062: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            createWorldFromWorldArea: (arg0: number | CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 858 obf: bootstrap._cpr
        mapOverlayManager: {
            method_2515: () => void;
            setTextFontIDSmall: (arg0: number) => void;
            setTextFontIDMedium: (arg0: number) => void;
            setTextFontIDLarge: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            setCategoryPriority: (arg0: number, arg1: number) => void;
            getCategoryPriority: (arg0: number) => number;
            method_2517: (arg0: number, arg1: number, arg2: number) => unknown;
            setDisableElement: (arg0: number, arg1: boolean) => void;
            setDisableElementCategory: (arg0: number, arg1: boolean) => void;
            setDisableElements: (arg0: boolean) => void;
            findNearestElement: (arg0: unknown, arg1: CoordGrid) => { pack: () => unknown };
            flashElement: (arg0: number) => void;
            flashElementCategory: (arg0: number) => unknown;
            setFlashLoops: (arg0: unknown) => void;
            defaultFlashLoops: unknown;
            setFlashTics: (arg0: unknown) => void;
            defaultFlashTics: unknown;
            setPerpetualFlash: (arg0: boolean) => void;
            stopCurrentFlashes: () => void;
            getDisableElement: (arg0: number) => unknown;
            getDisableElementCategory: (arg0: number) => unknown;
            getDisableElements: () => unknown;
            setDisableTextSize: (arg0: number, arg1: boolean) => void;
            getDisableTextSize: (arg0: number) => unknown;
            setDisableType: (arg0: number, arg1: boolean) => unknown;
            getDisableType: (arg0: number) => boolean;
            isLoaded: () => unknown;
            method_2520: () => { field_2071: unknown; field_2072: unknown };
            method_2519: () => { field_2071: unknown; field_2072: unknown };
            setWorld: (arg0: {
                setWorldMapWorld: (arg0: boolean) => void;
                method_1398: (arg0: boolean) => void;
                method_1433: () => { method_437: unknown };
            }) => void;
        };
        // 858 obf: bootstrap._ib
        configProvider: { getConfigType: (arg0: number, arg1: number) => unknown };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    }): void {
        field_4515 = arg0;
    }
}

// 858 obf: bootstrap.bli._rsj._bcc
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1358 ');
};

// 858 obf: bootstrap.bli._rrv._bcc
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1359 ');
};

// 858 obf: bootstrap.bli._sxb._bcc
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1360 ');
};

// 858 obf: bootstrap.bli._rrg._bcc
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (WorldMapAreas.getAreaByID(var1) === undefined) {
        throw new Error('1361 ' + var1 + '1361 ');
    }
    field_4515.sceneManager.saveActiveWorldIndex();
    method_3872(var1);
};

// 858 obf: bootstrap.bli._rri._bcc
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_4515.sceneManager.restoreActiveWorldIndex();
    let var1 = field_4515.sceneManager.getWorlds();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { getCurrentWorldMapArea: () => { method_1439: () => void } }[])[var2].getCurrentWorldMapArea().method_1439();
    }
    field_4515.sceneManager.destroyWorldMapWorlds();
    var1 = field_4515.sceneManager.getWorlds();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_1398: (arg0: boolean) => void }[])[var3].method_1398(false);
    }
    field_4515.mapOverlayManager.method_2515();
};

// 858 obf: bootstrap.bli._swh._bcc
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4515.sceneManager.getActiveWorld();
    if (var1 !== null && (var1 as typeof var1 & { method_1421: () => unknown }).method_1421()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._rrt._bcc
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 5;
    const var1 = arg0.intStack[arg0.intStackPointer] / 100;
    const var2 = arg0.intStack[arg0.intStackPointer + 1] / 100;
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    const var6 = field_4515.sceneManager.getActiveWorld();
    if (var6 !== null) {
        (
            var6 as typeof var6 & {
                setWorldMap3DViewLighting: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void;
            }
        ).setWorldMap3DViewLighting(var1, var2, var3, var4, var5);
    }
};

// 858 obf: bootstrap.bli._rrj._bcc
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 858 obf: bootstrap.bli._swk._bcc
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 === 0) {
        arg0.intStack[arg0.intStackPointer++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.intStack[arg0.intStackPointer++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.intStack[arg0.intStackPointer++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
    }
};

// 858 obf: bootstrap.bli._rrn._bcc
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 === MapOverlayManager.field_2075) {
        field_4515.mapOverlayManager.setTextFontIDSmall(var2);
    } else if (var1 === MapOverlayManager.field_2076) {
        field_4515.mapOverlayManager.setTextFontIDMedium(var2);
    } else if (var1 === MapOverlayManager.field_2077) {
        field_4515.mapOverlayManager.setTextFontIDLarge(var2);
    }
};

// 858 obf: bootstrap.bli._swo._bcc
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_2075) {
        var2 = field_4515.mapOverlayManager.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_2076) {
        var2 = field_4515.mapOverlayManager.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_2077) {
        var2 = field_4515.mapOverlayManager.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var2 as number;
    }
};

// 858 obf: bootstrap.bli._rrl._bcc
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    field_4515.mapOverlayManager.setCategoryPriority(var1, var2);
};

// 858 obf: bootstrap.bli._swm._bcc
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = field_4515.mapOverlayManager.getCategoryPriority(var1);
};

// 858 obf: bootstrap.bli._swi._bcc
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = field_4515.sceneManager.getActiveWorld();
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    const var4 = arg0.intStack[arg0.intStackPointer + 2];
    let var5 = field_4515.mapOverlayManager.method_2517(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.objectStack[arg0.objectStackPointer++] = var5 as string;
};

// 858 obf: bootstrap.bli._swq._bcc
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer] * MapConstants.FINE_PER_TILE;
    const var2 = arg0.intStack[arg0.intStackPointer + 1] * MapConstants.FINE_PER_TILE;
    const var3 = MapOverlayManager.method_2516(var1, 0, var2);
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var3.x);
    arg0.intStack[arg0.intStackPointer++] = Math.floor(var3.y);
};

// 858 obf: bootstrap.bli._sxk._bcc
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: number | CoordGrid;

    arg0.intStackPointer -= 2;
    let var2 = false;
    var1 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.getAreasByCoord as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.getAreasByCoord>) &
            typeof WorldMapAreas.getAreasByCoord
    )(var1);
    if (var4 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].getConfigID() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._rsi._bcc
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 0;
    const var3 = field_4515.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4515.mapOverlayManager.setDisableElement(var1, var2);
};

// 858 obf: bootstrap.bli._rsh._bcc
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 0;
    field_4515.mapOverlayManager.setDisableElementCategory(var1, var2);
};

// 858 obf: bootstrap.bli._rse._bcc
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer] === 0;
    field_4515.mapOverlayManager.setDisableElements(var1);
};

// 858 obf: bootstrap.bli._sxz._bcc
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = field_4515.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.intStack[arg0.intStackPointer + 1]);
    const var4 = field_4515.mapOverlayManager.findNearestElement(var2, var3);
    if (var4 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var4.pack() as number;
    }
};

// 858 obf: bootstrap.bli._rsa._bcc
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4515.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    field_4515.mapOverlayManager.flashElement(var1);
};

// 858 obf: bootstrap.bli._rsg._bcc
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4515.mapOverlayManager.flashElementCategory(var1);
};

// 858 obf: bootstrap.bli._tlz._bcc
ClientScriptOpCode._worldmap_setflashloops.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4515.mapOverlayManager.setFlashLoops(var1);
};

// 858 obf: bootstrap.bli._tma._bcc
ClientScriptOpCode._worldmap_setflashloops_default.execute = (arg0?: ClientScriptState): void => {
    field_4515.mapOverlayManager.setFlashLoops(field_4515.mapOverlayManager.defaultFlashLoops);
};

// 858 obf: bootstrap.bli._tmb._bcc
ClientScriptOpCode._worldmap_setflashtics.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4515.mapOverlayManager.setFlashTics(var1);
};

// 858 obf: bootstrap.bli._tmc._bcc
ClientScriptOpCode._worldmap_setflashtics_default.execute = (arg0?: ClientScriptState): void => {
    field_4515.mapOverlayManager.setFlashTics(field_4515.mapOverlayManager.defaultFlashTics);
};

// 858 obf: bootstrap.bli._tmd._bcc
ClientScriptOpCode._worldmap_perpetualflash.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer] === 1;
    field_4515.mapOverlayManager.setPerpetualFlash(var1);
};

// 858 obf: bootstrap.bli._tmf._bcc
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = (arg0?: ClientScriptState): void => {
    field_4515.mapOverlayManager.stopCurrentFlashes();
};

// 858 obf: bootstrap.bli._sxc._bcc
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var2.getOrigin()!.pack();
    }
};

// 858 obf: bootstrap.bli._sxd._bcc
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.intStack[arg0.intStackPointer++] =
            (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.intStack[arg0.intStackPointer++] =
            (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 858 obf: bootstrap.bli._sxf._bcc
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.intStack[arg0.intStackPointer++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.intStack[arg0.intStackPointer++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.intStack[arg0.intStackPointer++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.intStack[arg0.intStackPointer++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 858 obf: bootstrap.bli._sxl._bcc
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var2.getZoom();
    }
};

// 858 obf: bootstrap.bli._sxy._bcc
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4515.sceneManager.getActiveWorld();
    arg0.intStack[arg0.intStackPointer++] =
        var1 !== null
            ? (var1 as typeof var1 & { getCurrentWorldMapArea: () => { getConfigID: () => number } }).getCurrentWorldMapArea().getConfigID()
            : -1;
};

// 858 obf: bootstrap.bli._sxw._bcc
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4515.configProvider.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    const var3 = field_4515.mapOverlayManager.getDisableElement(var1);
    arg0.intStack[arg0.intStackPointer++] = var3 ? 0 : 1;
};

// 858 obf: bootstrap.bli._sxv._bcc
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4515.mapOverlayManager.getDisableElementCategory(var1);
    arg0.intStack[arg0.intStackPointer++] = var2 ? 0 : 1;
};

// 858 obf: bootstrap.bli._sxt._bcc
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4515.mapOverlayManager.getDisableElements() ? 0 : 1;
};

// 858 obf: bootstrap.bli._rrp._bcc
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_4515.mapOverlayManager.setDisableTextSize(var1, var2);
};

// 858 obf: bootstrap.bli._sws._bcc
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 < 0 || var1 > 2) {
        arg0.intStack[arg0.intStackPointer++] = 0;
        return;
    }
    arg0.intStack[arg0.intStackPointer++] = field_4515.mapOverlayManager.getDisableTextSize(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._rrr._bcc
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    if (!field_4515.mapOverlayManager.setDisableType(var1, var2)) {
        return;
    }
};

// 858 obf: bootstrap.bli._swt._bcc
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    let var2 = field_4515.mapOverlayManager.getDisableType(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.intStack[arg0.intStackPointer++] = var2 ? 1 : 0;
};

// 858 obf: bootstrap.bli._sxp._bcc
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.intStack[--arg0.intStackPointer]);
    const var2 = (
        field_4515.sceneManager.getActiveWorld() as { getCurrentWorldMapArea: () => { getDisplayCoord: (arg0: CoordGrid) => unknown } }
    )
        .getCurrentWorldMapArea()
        .getDisplayCoord(var1);
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { x: number }).x;
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { z: number }).z;
    }
};

// 858 obf: bootstrap.bli._swv._bcc
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: number | CoordGrid;

    var1 = arg0.intStack[--arg0.intStackPointer];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.getAreaByCoord as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.getAreaByCoord>) &
            typeof WorldMapAreas.getAreaByCoord
    )(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var2.getConfigID();
    }
};

// 858 obf: bootstrap.bli._swx._bcc
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = WorldMapAreas.getAreaByID(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if (var2 === undefined || var2.method_1437() === undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = var2.method_1437()!;
    }
};

// 858 obf: bootstrap.bli._swz._bcc
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1362 ');
};

// 858 obf: bootstrap.bli._sxr._bcc
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1363 ');
};

// 858 obf: bootstrap.bli._sxo._bcc
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1364 ');
};

// 858 obf: bootstrap.bli._swu._bcc
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1365 ');
};

// 858 obf: bootstrap.bli._sxm._bcc
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4515.mapOverlayManager.isLoaded() ? 1 : 0;
};

// 858 obf: bootstrap.bli._rry._bcc
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1366 ');
};

// 858 obf: bootstrap.bli._rrx._bcc
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1367 ');
};

// 858 obf: bootstrap.bli._tly._bcc
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1368 ');
};

// 858 obf: bootstrap.bli._tlx._bcc
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1369 ');
};

// 858 obf: bootstrap.bli._sxi._bcc
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4515.mapOverlayManager.method_2520();
    if (var1 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var1.field_2071 as number;
        arg0.intStack[arg0.intStackPointer++] = var1.field_2072 as number;
    }
};

// 858 obf: bootstrap.bli._sxh._bcc
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4515.mapOverlayManager.method_2519();
    if (var1 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = -1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var1.field_2071 as number;
        arg0.intStack[arg0.intStackPointer++] = var1.field_2072 as number;
    }
};

// 858 obf: bootstrap.bli._rrw._bcc
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    method_3872(var1);
};

// 858 obf: bootstrap.bli._rrz._bcc
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    let var2: number | CoordGrid = arg0.intStack[arg0.intStackPointer + 1];
    var2 = new CoordGrid(var2);
    method_3872(var1, var2);
};

// 858 obf: bootstrap.bli._rsc._bcc
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    let var2: number | CoordGrid = arg0.intStack[arg0.intStackPointer + 1];
    var2 = new CoordGrid(var2);
    method_3872(var1, var2);
};

// 858 obf: bootstrap.dj.c
method_3872 = (arg0: number, arg1?: number | CoordGrid) => {
    const var1 = field_4515.mainLogicManager.method_1433();
    let var2 = field_4515.sceneManager.setActiveWorldByAreaID(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_4515.sceneManager.setActiveWorldByCoord(arg1);
    }
    if (!var2) {
        if (!field_4515.sceneManager.method_2062(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_4515.sceneManager.createWorldFromWorldArea(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_4515.sceneManager.getActiveWorld();
    (var3 as { setWorldMapWorld: (arg0: boolean) => void }).setWorldMapWorld(true);
    (var3 as { method_1398: (arg0: boolean) => void }).method_1398(true);
    const var4 = WorldMapAreas.getAreaByID(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_1433: () => unknown }).method_1433();
    (var5 as { method_437: (arg0: number, arg1: number) => void }).method_437(var4.getBackgroundColour(), 0);
    field_4515.mapOverlayManager.setWorld(
        var3 as {
            setWorldMapWorld: (arg0: boolean) => void;
            method_1398: (arg0: boolean) => void;
            method_1433: () => { method_437: unknown };
        }
    );
};
