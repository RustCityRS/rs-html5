import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 780 obf: bootstrap.bda.c
let method_4617: (arg0: number, arg1?: CoordGrid) => void;

// 780 obf: bootstrap.bda.a
let field_5788: {
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_2882: () => void;
        method_2883: () => void;
        method_2884: () => unknown;
        method_2885: () => void;
        method_1518: () => unknown;
        method_2886: (arg0: number, arg1: boolean) => boolean;
        method_2887: (arg0: CoordGrid) => boolean;
        method_2888: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_2627: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 780 obf: bootstrap._cob
    field_3121: {
        method_2868: () => void;
        method_2861: (arg0: number) => void;
        method_2862: (arg0: number) => void;
        method_2863: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_2859: (arg0: unknown, arg1: unknown) => void;
        method_2860: (arg0: unknown) => unknown;
        method_2870: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_2855: (arg0: number, arg1: boolean) => void;
        method_2857: (arg0: number, arg1: boolean) => void;
        method_2853: (arg0: boolean) => void;
        method_2876: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_2872: (arg0: unknown) => void;
        method_2873: (arg0: unknown) => unknown;
        method_2856: (arg0: number) => unknown;
        method_2858: (arg0: number) => unknown;
        method_2854: () => unknown;
        method_2864: (arg0: number, arg1: boolean) => void;
        method_2865: (arg0: number) => unknown;
        method_2866: (arg0: number, arg1: boolean) => unknown;
        method_2867: (arg0: number) => boolean;
        method_932: () => unknown;
        method_2875: () => { field_3232: unknown; field_3233: unknown };
        method_2874: () => { field_3232: unknown; field_3233: unknown };
        method_1399: (arg0: {
            method_2889: (arg0: boolean) => void;
            method_2272: (arg0: boolean) => void;
            method_2637: () => { method_723: unknown };
        }) => void;
    };
    // 780 obf: bootstrap._ib
    field_1427: { method_1446: (arg0: number, arg1: unknown) => unknown };
    // 780 obf: bootstrap._cnh
    field_1689: { method_2637: () => unknown };
};
// 780 obf: bootstrap.bda.b
// 780 obf: bootstrap.bda
export class WorldMapOps {
    private constructor() {}

    // 780 obf: bootstrap.bda._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ckk
        sceneManager: {
            method_2882: () => void;
            method_2883: () => void;
            method_2884: () => unknown;
            method_2885: () => void;
            method_1518: () => unknown;
            method_2886: (arg0: number, arg1: boolean) => boolean;
            method_2887: (arg0: CoordGrid) => boolean;
            method_2888: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_2627: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 780 obf: bootstrap._cob
        field_3121: {
            method_2868: () => void;
            method_2861: (arg0: number) => void;
            method_2862: (arg0: number) => void;
            method_2863: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_2859: (arg0: unknown, arg1: unknown) => void;
            method_2860: (arg0: unknown) => unknown;
            method_2870: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_2855: (arg0: number, arg1: boolean) => void;
            method_2857: (arg0: number, arg1: boolean) => void;
            method_2853: (arg0: boolean) => void;
            method_2876: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_2872: (arg0: unknown) => void;
            method_2873: (arg0: unknown) => unknown;
            method_2856: (arg0: number) => unknown;
            method_2858: (arg0: number) => unknown;
            method_2854: () => unknown;
            method_2864: (arg0: number, arg1: boolean) => void;
            method_2865: (arg0: number) => unknown;
            method_2866: (arg0: number, arg1: boolean) => unknown;
            method_2867: (arg0: number) => boolean;
            method_932: () => unknown;
            method_2875: () => { field_3232: unknown; field_3233: unknown };
            method_2874: () => { field_3232: unknown; field_3233: unknown };
            method_1399: (arg0: {
                method_2889: (arg0: boolean) => void;
                method_2272: (arg0: boolean) => void;
                method_2637: () => { method_723: unknown };
            }) => void;
        };
        // 780 obf: bootstrap._ib
        field_1427: { method_1446: (arg0: number, arg1: unknown) => unknown };
        // 780 obf: bootstrap._cnh
        field_1689: { method_2637: () => unknown };
    }): void {
        field_5788 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qrl._bce
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1110 ');
};

// 780 obf: bootstrap.bfm._qqw._bce
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1111 ');
};

// 780 obf: bootstrap.bfm._ruf._bce
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1112 ');
};

// 780 obf: bootstrap.bfm._qqj._bce
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (WorldMapAreas.method_2881(var1) === undefined) {
        throw new Error('1113 ' + var1 + '1113 ');
    }
    field_5788.sceneManager.method_2882();
    method_4617(var1);
};

// 780 obf: bootstrap.bfm._qql._bce
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_5788.sceneManager.method_2883();
    let var1 = field_5788.sceneManager.method_2884();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_2424: () => { method_2839: () => void } }[])[var2].method_2424().method_2839();
    }
    field_5788.sceneManager.method_2885();
    var1 = field_5788.sceneManager.method_2884();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_2272: (arg0: boolean) => void }[])[var3].method_2272(false);
    }
    field_5788.field_3121.method_2868();
};

// 780 obf: bootstrap.bfm._rtm._bce
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5788.sceneManager.method_1518();
    if (var1 !== null && (var1 as typeof var1 & { method_2677: () => unknown }).method_2677()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._qqv._bce
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 5;
    const var1 = arg0.field_1998[arg0.field_1999] / 100;
    const var2 = arg0.field_1998[arg0.field_1999 + 1] / 100;
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    const var6 = field_5788.sceneManager.method_1518();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_2890: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_2890(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 780 obf: bootstrap.bfm._qqn._bce
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 780 obf: bootstrap.bfm._rtp._bce
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 === 0) {
        arg0.field_1998[arg0.field_1999++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.field_1998[arg0.field_1999++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.field_1998[arg0.field_1999++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
    }
};

// 780 obf: bootstrap.bfm._qqq._bce
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 === MapOverlayManager.field_3236) {
        field_5788.field_3121.method_2861(var2);
    } else if (var1 === MapOverlayManager.field_3237) {
        field_5788.field_3121.method_2862(var2);
    } else if (var1 === MapOverlayManager.field_3238) {
        field_5788.field_3121.method_2863(var2);
    }
};

// 780 obf: bootstrap.bfm._rtt._bce
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_3236) {
        var2 = field_5788.field_3121.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_3237) {
        var2 = field_5788.field_3121.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_3238) {
        var2 = field_5788.field_3121.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var2 as number;
    }
};

// 780 obf: bootstrap.bfm._qqo._bce
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    field_5788.field_3121.method_2859(var1, var2);
};

// 780 obf: bootstrap.bfm._rtr._bce
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = field_5788.field_3121.method_2860(var1) as number;
};

// 780 obf: bootstrap.bfm._rto._bce
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = field_5788.sceneManager.method_1518();
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    const var4 = arg0.field_1998[arg0.field_1999 + 2];
    let var5 = field_5788.field_3121.method_2870(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_2000[arg0.field_2001++] = var5 as string;
};

// 780 obf: bootstrap.bfm._rtu._bce
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999] * MapConstants.field_937;
    const var2 = arg0.field_1998[arg0.field_1999 + 1] * MapConstants.field_937;
    const var3 = MapOverlayManager.method_2869(var1, 0, var2);
    arg0.field_1998[arg0.field_1999++] = Math.floor(var3.x);
    arg0.field_1998[arg0.field_1999++] = Math.floor(var3.y);
};

// 780 obf: bootstrap.bfm._ruo._bce
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_1999 -= 2;
    let var2 = false;
    var1 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_2878 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_2878>) &
            typeof WorldMapAreas.method_2878
    )(var1);
    if (var4 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_2832() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._qrj._bce
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 0;
    const var3 = field_5788.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    field_5788.field_3121.method_2855(var1, var2);
};

// 780 obf: bootstrap.bfm._qri._bce
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 0;
    field_5788.field_3121.method_2857(var1, var2);
};

// 780 obf: bootstrap.bfm._qrg._bce
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999] === 0;
    field_5788.field_3121.method_2853(var1);
};

// 780 obf: bootstrap.bfm._rvb._bce
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = field_5788.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_1998[arg0.field_1999 + 1]);
    const var4 = field_5788.field_3121.method_2876(var2, var3);
    if (var4 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var4.pack();
    }
};

// 780 obf: bootstrap.bfm._qre._bce
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5788.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    field_5788.field_3121.method_2872(var1);
};

// 780 obf: bootstrap.bfm._qrh._bce
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5788.field_3121.method_2873(var1);
};

// 780 obf: bootstrap.bfm._ruh._bce
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = WorldMapAreas.method_2881(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = var2.method_2835()!.pack();
    }
};

// 780 obf: bootstrap.bfm._rui._bce
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = WorldMapAreas.method_2881(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 780 obf: bootstrap.bfm._ruj._bce
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = WorldMapAreas.method_2881(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_1998[arg0.field_1999++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 780 obf: bootstrap.bfm._ruq._bce
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = WorldMapAreas.method_2881(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var2.method_2838();
    }
};

// 780 obf: bootstrap.bfm._rva._bce
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5788.sceneManager.method_1518();
    arg0.field_1998[arg0.field_1999++] =
        var1 !== null ? (var1 as typeof var1 & { method_2424: () => { method_2832: () => number } }).method_2424().method_2832() : -1;
};

// 780 obf: bootstrap.bfm._ruz._bce
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5788.field_1427.method_1446(Js5ConfigGroup_.field_353.field_327, var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    const var3 = field_5788.field_3121.method_2856(var1);
    arg0.field_1998[arg0.field_1999++] = var3 ? 0 : 1;
};

// 780 obf: bootstrap.bfm._ruy._bce
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5788.field_3121.method_2858(var1);
    arg0.field_1998[arg0.field_1999++] = var2 ? 0 : 1;
};

// 780 obf: bootstrap.bfm._rux._bce
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5788.field_3121.method_2854() ? 0 : 1;
};

// 780 obf: bootstrap.bfm._qqs._bce
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_5788.field_3121.method_2864(var1, var2);
};

// 780 obf: bootstrap.bfm._rtv._bce
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 < 0 || var1 > 2) {
        arg0.field_1998[arg0.field_1999++] = 0;
        return;
    }
    arg0.field_1998[arg0.field_1999++] = field_5788.field_3121.method_2865(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qqu._bce
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 1;
    if (!field_5788.field_3121.method_2866(var1, var2)) {
        return;
    }
};

// 780 obf: bootstrap.bfm._rtw._bce
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    let var2 = field_5788.field_3121.method_2867(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_1998[arg0.field_1999++] = var2 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._ruu._bce
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_1998[--arg0.field_1999]);
    const var2 = (field_5788.sceneManager.method_1518() as { method_2424: () => { method_2842: (arg0: CoordGrid) => unknown } })
        .method_2424()
        .method_2842(var1);
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { field_954: number }).field_954;
    }
};

// 780 obf: bootstrap.bfm._rua._bce
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_1998[--arg0.field_1999];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_2879 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_2879>) &
            typeof WorldMapAreas.method_2879
    )(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var2.method_2832();
    }
};

// 780 obf: bootstrap.bfm._ruc._bce
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = WorldMapAreas.method_2881(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var2 === undefined || var2.method_2834() === undefined) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = var2.method_2834()!;
    }
};

// 780 obf: bootstrap.bfm._rue._bce
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1114 ');
};

// 780 obf: bootstrap.bfm._ruv._bce
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1115 ');
};

// 780 obf: bootstrap.bfm._rus._bce
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1116 ');
};

// 780 obf: bootstrap.bfm._rty._bce
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1117 ');
};

// 780 obf: bootstrap.bfm._rur._bce
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5788.field_3121.method_932() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qrb._bce
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1118 ');
};

// 780 obf: bootstrap.bfm._qra._bce
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1119 ');
};

// 780 obf: bootstrap.bfm._rum._bce
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5788.field_3121.method_2875();
    if (var1 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var1.field_3232 as number;
        arg0.field_1998[arg0.field_1999++] = var1.field_3233 as number;
    }
};

// 780 obf: bootstrap.bfm._rul._bce
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5788.field_3121.method_2874();
    if (var1 === undefined) {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = -1;
    } else {
        arg0.field_1998[arg0.field_1999++] = var1.field_3232 as number;
        arg0.field_1998[arg0.field_1999++] = var1.field_3233 as number;
    }
};

// 780 obf: bootstrap.bfm._qqy._bce
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    method_4617(var1);
};

// 780 obf: bootstrap.bfm._qrc._bce
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    let var2: CoordGrid | number = arg0.field_1998[arg0.field_1999 + 1];
    var2 = new CoordGrid(var2);
    method_4617(var1, var2);
};

// 780 obf: bootstrap.bfm._qrf._bce
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    let var2: CoordGrid | number = arg0.field_1998[arg0.field_1999 + 1];
    var2 = new CoordGrid(var2);
    method_4617(var1, var2);
};

// 780 obf: bootstrap.bda.c
method_4617 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_5788.field_1689.method_2637();
    let var2 = field_5788.sceneManager.method_2886(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_5788.sceneManager.method_2887(arg1);
    }
    if (!var2) {
        if (!field_5788.sceneManager.method_2888(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_5788.sceneManager.method_2627(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_5788.sceneManager.method_1518();
    (var3 as { method_2889: (arg0: boolean) => void }).method_2889(true);
    (var3 as { method_2272: (arg0: boolean) => void }).method_2272(true);
    const var4 = WorldMapAreas.method_2881(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2637: () => unknown }).method_2637();
    (var5 as { method_723: (arg0: number, arg1: number) => void }).method_723(var4.method_2836(), 0);
    field_5788.field_3121.method_1399(
        var3 as { method_2889: (arg0: boolean) => void; method_2272: (arg0: boolean) => void; method_2637: () => { method_723: unknown } }
    );
};
