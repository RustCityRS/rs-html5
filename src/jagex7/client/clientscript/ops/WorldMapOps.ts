import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 789 obf: bootstrap.bhl.c
let method_4590: (arg0: number, arg1?: CoordGrid) => void;

// 789 obf: bootstrap.bhl.a
let field_5412: {
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_1989: () => void;
        method_1990: () => void;
        method_1991: () => unknown;
        method_1992: () => void;
        method_1785: () => unknown;
        method_1993: (arg0: number, arg1: boolean) => boolean;
        method_1994: (arg0: CoordGrid) => boolean;
        method_1995: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_1996: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 789 obf: bootstrap._cog
    field_2172: {
        method_1924: () => void;
        method_1916: (arg0: number) => void;
        method_1917: (arg0: number) => void;
        method_1918: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_1914: (arg0: unknown, arg1: unknown) => void;
        method_1915: (arg0: unknown) => unknown;
        method_1926: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_1910: (arg0: number, arg1: boolean) => void;
        method_1912: (arg0: number, arg1: boolean) => void;
        method_1908: (arg0: boolean) => void;
        method_1933: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_1929: (arg0: unknown) => void;
        method_1930: (arg0: unknown) => unknown;
        method_1911: (arg0: number) => unknown;
        method_1913: (arg0: number) => unknown;
        method_1909: () => unknown;
        method_1919: (arg0: number, arg1: boolean) => void;
        method_1920: (arg0: number) => unknown;
        method_1921: (arg0: number, arg1: boolean) => unknown;
        method_1922: (arg0: number) => boolean;
        method_856: () => unknown;
        method_1932: () => { field_1992: unknown; field_1993: unknown };
        method_1931: () => { field_1992: unknown; field_1993: unknown };
        method_1398: (arg0: {
            method_1997: (arg0: boolean) => void;
            method_1981: (arg0: boolean) => void;
            method_1998: () => { method_699: unknown };
        }) => void;
    };
    // 789 obf: bootstrap._ih
    field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
    // 789 obf: bootstrap._cnp
    field_1706: { method_1998: () => unknown };
};
// 789 obf: bootstrap.bhl.b
// 789 obf: bootstrap.bhl
export class WorldMapOps {
    private constructor() {}

    // 789 obf: bootstrap.bhl._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._ckr
        sceneManager: {
            method_1989: () => void;
            method_1990: () => void;
            method_1991: () => unknown;
            method_1992: () => void;
            method_1785: () => unknown;
            method_1993: (arg0: number, arg1: boolean) => boolean;
            method_1994: (arg0: CoordGrid) => boolean;
            method_1995: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_1996: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 789 obf: bootstrap._cog
        field_2172: {
            method_1924: () => void;
            method_1916: (arg0: number) => void;
            method_1917: (arg0: number) => void;
            method_1918: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_1914: (arg0: unknown, arg1: unknown) => void;
            method_1915: (arg0: unknown) => unknown;
            method_1926: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_1910: (arg0: number, arg1: boolean) => void;
            method_1912: (arg0: number, arg1: boolean) => void;
            method_1908: (arg0: boolean) => void;
            method_1933: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_1929: (arg0: unknown) => void;
            method_1930: (arg0: unknown) => unknown;
            method_1911: (arg0: number) => unknown;
            method_1913: (arg0: number) => unknown;
            method_1909: () => unknown;
            method_1919: (arg0: number, arg1: boolean) => void;
            method_1920: (arg0: number) => unknown;
            method_1921: (arg0: number, arg1: boolean) => unknown;
            method_1922: (arg0: number) => boolean;
            method_856: () => unknown;
            method_1932: () => { field_1992: unknown; field_1993: unknown };
            method_1931: () => { field_1992: unknown; field_1993: unknown };
            method_1398: (arg0: {
                method_1997: (arg0: boolean) => void;
                method_1981: (arg0: boolean) => void;
                method_1998: () => { method_699: unknown };
            }) => void;
        };
        // 789 obf: bootstrap._ih
        field_1523: { method_1493: (arg0: number, arg1: unknown) => unknown };
        // 789 obf: bootstrap._cnp
        field_1706: { method_1998: () => unknown };
    }): void {
        field_5412 = arg0;
    }
}

// 789 obf: bootstrap.ww._raa._bbn
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('925 ');
};

// 789 obf: bootstrap.ww._qzk._bbn
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('926 ');
};

// 789 obf: bootstrap.ww._sdy._bbn
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('927 ');
};

// 789 obf: bootstrap.ww._qyw._bbn
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (WorldMapAreas.method_1966(var1) === undefined) {
        throw new Error('928 ' + var1 + '928 ');
    }
    field_5412.sceneManager.method_1989();
    method_4590(var1);
};

// 789 obf: bootstrap.ww._qyy._bbn
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_5412.sceneManager.method_1990();
    let var1 = field_5412.sceneManager.method_1991();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_1903: () => { method_1859: () => void } }[])[var2].method_1903().method_1859();
    }
    field_5412.sceneManager.method_1992();
    var1 = field_5412.sceneManager.method_1991();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_1981: (arg0: boolean) => void }[])[var3].method_1981(false);
    }
    field_5412.field_2172.method_1924();
};

// 789 obf: bootstrap.ww._sdf._bbn
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5412.sceneManager.method_1785();
    if (var1 !== null && (var1 as typeof var1 & { method_1793: () => unknown }).method_1793()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._qzi._bbn
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 5;
    const var1 = arg0.field_2153[arg0.field_2154] / 100;
    const var2 = arg0.field_2153[arg0.field_2154 + 1] / 100;
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    const var6 = field_5412.sceneManager.method_1785();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_1999: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_1999(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 789 obf: bootstrap.ww._qza._bbn
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === 0) {
        LODConstants.method_1974(var2);
    } else if (var1 === 1) {
        LODConstants.method_1975(var2);
    } else if (var1 === 2) {
        LODConstants.method_1976(var2);
    }
};

// 789 obf: bootstrap.ww._sdi._bbn
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 === 0) {
        arg0.field_2153[arg0.field_2154++] = LODConstants.method_1971();
    } else if (var1 === 1) {
        arg0.field_2153[arg0.field_2154++] = LODConstants.method_1972();
    } else if (var1 === 2) {
        arg0.field_2153[arg0.field_2154++] = LODConstants.method_1973();
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
    }
};

// 789 obf: bootstrap.ww._qzd._bbn
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 === MapOverlayManager.field_1996) {
        field_5412.field_2172.method_1916(var2);
    } else if (var1 === MapOverlayManager.field_1997) {
        field_5412.field_2172.method_1917(var2);
    } else if (var1 === MapOverlayManager.field_1998) {
        field_5412.field_2172.method_1918(var2);
    }
};

// 789 obf: bootstrap.ww._sdk._bbn
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_1996) {
        var2 = field_5412.field_2172.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_1997) {
        var2 = field_5412.field_2172.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_1998) {
        var2 = field_5412.field_2172.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var2 as number;
    }
};

// 789 obf: bootstrap.ww._qzc._bbn
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    field_5412.field_2172.method_1914(var1, var2);
};

// 789 obf: bootstrap.ww._sdj._bbn
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = field_5412.field_2172.method_1915(var1) as number;
};

// 789 obf: bootstrap.ww._sdh._bbn
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = field_5412.sceneManager.method_1785();
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    const var4 = arg0.field_2153[arg0.field_2154 + 2];
    let var5 = field_5412.field_2172.method_1926(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_2155[arg0.field_2156++] = var5 as string;
};

// 789 obf: bootstrap.ww._sdl._bbn
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154] * MapConstants.field_101;
    const var2 = arg0.field_2153[arg0.field_2154 + 1] * MapConstants.field_101;
    const var3 = MapOverlayManager.method_1925(var1, 0, var2);
    arg0.field_2153[arg0.field_2154++] = Math.floor(var3.x);
    arg0.field_2153[arg0.field_2154++] = Math.floor(var3.y);
};

// 789 obf: bootstrap.ww._sei._bbn
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_2154 -= 2;
    let var2 = false;
    var1 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_1963 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_1963>) &
            typeof WorldMapAreas.method_1963
    )(var1);
    if (var4 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_1851() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._qzz._bbn
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 0;
    const var3 = field_5412.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    field_5412.field_2172.method_1910(var1, var2);
};

// 789 obf: bootstrap.ww._qzx._bbn
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 0;
    field_5412.field_2172.method_1912(var1, var2);
};

// 789 obf: bootstrap.ww._qzt._bbn
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154] === 0;
    field_5412.field_2172.method_1908(var1);
};

// 789 obf: bootstrap.ww._sfc._bbn
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = field_5412.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_2153[arg0.field_2154 + 1]);
    const var4 = field_5412.field_2172.method_1933(var2, var3);
    if (var4 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var4.pack();
    }
};

// 789 obf: bootstrap.ww._qzq._bbn
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5412.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    field_5412.field_2172.method_1929(var1);
};

// 789 obf: bootstrap.ww._qzv._bbn
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5412.field_2172.method_1930(var1);
};

// 789 obf: bootstrap.ww._sea._bbn
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = WorldMapAreas.method_1966(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = var2.method_1854()!.pack();
    }
};

// 789 obf: bootstrap.ww._sec._bbn
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = WorldMapAreas.method_1966(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 789 obf: bootstrap.ww._see._bbn
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = WorldMapAreas.method_1966(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_2153[arg0.field_2154++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 789 obf: bootstrap.ww._sek._bbn
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = WorldMapAreas.method_1966(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var2.method_1857();
    }
};

// 789 obf: bootstrap.ww._sfa._bbn
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5412.sceneManager.method_1785();
    arg0.field_2153[arg0.field_2154++] =
        var1 !== null ? (var1 as typeof var1 & { method_1903: () => { method_1851: () => number } }).method_1903().method_1851() : -1;
};

// 789 obf: bootstrap.ww._sey._bbn
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5412.field_1523.method_1493(Js5ConfigGroup_.field_506.field_480, var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    const var3 = field_5412.field_2172.method_1911(var1);
    arg0.field_2153[arg0.field_2154++] = var3 ? 0 : 1;
};

// 789 obf: bootstrap.ww._sew._bbn
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_5412.field_2172.method_1913(var1);
    arg0.field_2153[arg0.field_2154++] = var2 ? 0 : 1;
};

// 789 obf: bootstrap.ww._sev._bbn
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_5412.field_2172.method_1909() ? 0 : 1;
};

// 789 obf: bootstrap.ww._qzf._bbn
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_5412.field_2172.method_1919(var1, var2);
};

// 789 obf: bootstrap.ww._sdn._bbn
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 < 0 || var1 > 2) {
        arg0.field_2153[arg0.field_2154++] = 0;
        return;
    }
    arg0.field_2153[arg0.field_2154++] = field_5412.field_2172.method_1920(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._qzg._bbn
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    if (!field_5412.field_2172.method_1921(var1, var2)) {
        return;
    }
};

// 789 obf: bootstrap.ww._sdp._bbn
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    let var2 = field_5412.field_2172.method_1922(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_2153[arg0.field_2154++] = var2 ? 1 : 0;
};

// 789 obf: bootstrap.ww._ses._bbn
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_2153[--arg0.field_2154]);
    const var2 = (field_5412.sceneManager.method_1785() as { method_1903: () => { method_1862: (arg0: CoordGrid) => unknown } })
        .method_1903()
        .method_1862(var1);
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { field_118: number }).field_118;
    }
};

// 789 obf: bootstrap.ww._sdt._bbn
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_2153[--arg0.field_2154];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_1964 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_1964>) &
            typeof WorldMapAreas.method_1964
    )(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var2.method_1851();
    }
};

// 789 obf: bootstrap.ww._sdv._bbn
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = WorldMapAreas.method_1966(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    if (var2 === undefined || var2.method_1853() === undefined) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = var2.method_1853()!;
    }
};

// 789 obf: bootstrap.ww._sdw._bbn
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('929 ');
};

// 789 obf: bootstrap.ww._seu._bbn
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('930 ');
};

// 789 obf: bootstrap.ww._seo._bbn
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('931 ');
};

// 789 obf: bootstrap.ww._sdr._bbn
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('932 ');
};

// 789 obf: bootstrap.ww._sem._bbn
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_5412.field_2172.method_856() ? 1 : 0;
};

// 789 obf: bootstrap.ww._qzn._bbn
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('933 ');
};

// 789 obf: bootstrap.ww._qzm._bbn
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('934 ');
};

// 789 obf: bootstrap.ww._seg._bbn
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5412.field_2172.method_1932();
    if (var1 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var1.field_1992 as number;
        arg0.field_2153[arg0.field_2154++] = var1.field_1993 as number;
    }
};

// 789 obf: bootstrap.ww._sef._bbn
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5412.field_2172.method_1931();
    if (var1 === undefined) {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = -1;
    } else {
        arg0.field_2153[arg0.field_2154++] = var1.field_1992 as number;
        arg0.field_2153[arg0.field_2154++] = var1.field_1993 as number;
    }
};

// 789 obf: bootstrap.ww._qzl._bbn
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    method_4590(var1);
};

// 789 obf: bootstrap.ww._qzo._bbn
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    let var2: CoordGrid | number = arg0.field_2153[arg0.field_2154 + 1];
    var2 = new CoordGrid(var2);
    method_4590(var1, var2);
};

// 789 obf: bootstrap.ww._qzr._bbn
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    let var2: CoordGrid | number = arg0.field_2153[arg0.field_2154 + 1];
    var2 = new CoordGrid(var2);
    method_4590(var1, var2);
};

// 789 obf: bootstrap.bhl.c
method_4590 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_5412.field_1706.method_1998();
    let var2 = field_5412.sceneManager.method_1993(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_5412.sceneManager.method_1994(arg1);
    }
    if (!var2) {
        if (!field_5412.sceneManager.method_1995(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_5412.sceneManager.method_1996(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_5412.sceneManager.method_1785();
    (var3 as { method_1997: (arg0: boolean) => void }).method_1997(true);
    (var3 as { method_1981: (arg0: boolean) => void }).method_1981(true);
    const var4 = WorldMapAreas.method_1966(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_1998: () => unknown }).method_1998();
    (var5 as { method_699: (arg0: number, arg1: number) => void }).method_699(var4.method_1855(), 0);
    field_5412.field_2172.method_1398(
        var3 as { method_1997: (arg0: boolean) => void; method_1981: (arg0: boolean) => void; method_1998: () => { method_699: unknown } }
    );
};
