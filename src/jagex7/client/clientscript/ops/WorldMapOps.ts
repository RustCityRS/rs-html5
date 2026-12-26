import { MapConstants } from '../../../constants/MapConstants';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { LODConstants } from '../../../game/runetek5/lod/LODConstants';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { MapOverlayManager } from '../../draw/MapOverlayManager';

// 822 obf: bootstrap.bia.c
let method_5220: (arg0: number, arg1?: CoordGrid) => void;

// 822 obf: bootstrap.bia.a
let field_6688: {
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_3930: () => void;
        method_3931: () => void;
        method_3932: () => unknown;
        method_3933: () => void;
        method_1810: () => unknown;
        method_3934: (arg0: number, arg1: boolean) => boolean;
        method_3935: (arg0: CoordGrid) => boolean;
        method_3936: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        method_3282: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
    };
    // 822 obf: bootstrap._cov
    field_3364: {
        method_3828: () => void;
        method_3817: (arg0: number) => void;
        method_3818: (arg0: number) => void;
        method_3819: (arg0: number) => void;
        getTextFontIDSmall: () => unknown;
        getTextFontIDMedium: () => unknown;
        getTextFontIDLarge: () => unknown;
        method_3815: (arg0: unknown, arg1: unknown) => void;
        method_3816: (arg0: unknown) => unknown;
        method_3830: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_3811: (arg0: number, arg1: boolean) => void;
        method_3813: (arg0: number, arg1: boolean) => void;
        method_3809: (arg0: boolean) => void;
        method_3835: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
        method_3831: (arg0: unknown) => void;
        method_3832: (arg0: unknown) => unknown;
        method_3820: (arg0: unknown) => void;
        field_4040: unknown;
        method_3821: (arg0: unknown) => void;
        field_4039: unknown;
        method_3822: (arg0: boolean) => void;
        method_3823: () => void;
        method_3812: (arg0: number) => unknown;
        method_3814: (arg0: number) => unknown;
        method_3810: () => unknown;
        method_3824: (arg0: number, arg1: boolean) => void;
        method_3825: (arg0: number) => unknown;
        method_3826: (arg0: number, arg1: boolean) => unknown;
        method_3827: (arg0: number) => boolean;
        method_570: () => unknown;
        method_3834: () => { field_4035: unknown; field_4036: unknown };
        method_3833: () => { field_4035: unknown; field_4036: unknown };
        method_1635: (arg0: {
            method_3937: (arg0: boolean) => void;
            method_2362: (arg0: boolean) => void;
            method_2354: () => { method_526: unknown };
        }) => void;
    };
    // 822 obf: bootstrap._ir
    field_1488: { method_1505: (arg0: number, arg1: number) => unknown };
    // 822 obf: bootstrap._coc
    field_1653: { method_2354: () => unknown };
};
// 822 obf: bootstrap.bia.b
// 822 obf: bootstrap.bia
export class WorldMapOps {
    private constructor() {}

    // 822 obf: bootstrap.bia._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cla
        sceneManager: {
            method_3930: () => void;
            method_3931: () => void;
            method_3932: () => unknown;
            method_3933: () => void;
            method_1810: () => unknown;
            method_3934: (arg0: number, arg1: boolean) => boolean;
            method_3935: (arg0: CoordGrid) => boolean;
            method_3936: (arg0: number, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
            method_3282: (arg0: CoordGrid, arg1: unknown, arg2: boolean, arg3: boolean) => boolean;
        };
        // 822 obf: bootstrap._cov
        field_3364: {
            method_3828: () => void;
            method_3817: (arg0: number) => void;
            method_3818: (arg0: number) => void;
            method_3819: (arg0: number) => void;
            getTextFontIDSmall: () => unknown;
            getTextFontIDMedium: () => unknown;
            getTextFontIDLarge: () => unknown;
            method_3815: (arg0: unknown, arg1: unknown) => void;
            method_3816: (arg0: unknown) => unknown;
            method_3830: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            method_3811: (arg0: number, arg1: boolean) => void;
            method_3813: (arg0: number, arg1: boolean) => void;
            method_3809: (arg0: boolean) => void;
            method_3835: (arg0: unknown, arg1: CoordGrid) => { pack: () => number };
            method_3831: (arg0: unknown) => void;
            method_3832: (arg0: unknown) => unknown;
            method_3820: (arg0: unknown) => void;
            field_4040: unknown;
            method_3821: (arg0: unknown) => void;
            field_4039: unknown;
            method_3822: (arg0: boolean) => void;
            method_3823: () => void;
            method_3812: (arg0: number) => unknown;
            method_3814: (arg0: number) => unknown;
            method_3810: () => unknown;
            method_3824: (arg0: number, arg1: boolean) => void;
            method_3825: (arg0: number) => unknown;
            method_3826: (arg0: number, arg1: boolean) => unknown;
            method_3827: (arg0: number) => boolean;
            method_570: () => unknown;
            method_3834: () => { field_4035: unknown; field_4036: unknown };
            method_3833: () => { field_4035: unknown; field_4036: unknown };
            method_1635: (arg0: {
                method_3937: (arg0: boolean) => void;
                method_2362: (arg0: boolean) => void;
                method_2354: () => { method_526: unknown };
            }) => void;
        };
        // 822 obf: bootstrap._ir
        field_1488: { method_1505: (arg0: number, arg1: number) => unknown };
        // 822 obf: bootstrap._coc
        field_1653: { method_2354: () => unknown };
    }): void {
        field_6688 = arg0;
    }
}

// 822 obf: bootstrap.wt._rjx._bcg
ClientScriptOpCode._worldmap_closemap.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1230 ');
};

// 822 obf: bootstrap.wt._rjf._bcg
ClientScriptOpCode._worldmap_setzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1231 ');
};

// 822 obf: bootstrap.wt._sno._bcg
ClientScriptOpCode._worldmap_getdisplayposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1232 ');
};

// 822 obf: bootstrap.wt._rit._bcg
ClientScriptOpCode._worldmap_3dview_enable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (WorldMapAreas.method_2312(var1) === undefined) {
        throw new Error('1233 ' + var1 + '1233 ');
    }
    field_6688.sceneManager.method_3930();
    method_5220(var1);
};

// 822 obf: bootstrap.wt._riu._bcg
ClientScriptOpCode._worldmap_3dview_disable.execute = (arg0?: ClientScriptState): void => {
    field_6688.sceneManager.method_3931();
    let var1 = field_6688.sceneManager.method_3932();
    for (let var2 = 0; var2 < (var1 as { length: number }).length; var2++) {
        (var1 as { method_3303: () => { method_2303: () => void } }[])[var2].method_3303().method_2303();
    }
    field_6688.sceneManager.method_3933();
    var1 = field_6688.sceneManager.method_3932();
    for (let var3 = 0; var3 < (var1 as { length: number }).length; var3++) {
        (var1 as { method_2362: (arg0: boolean) => void }[])[var3].method_2362(false);
    }
    field_6688.field_3364.method_3828();
};

// 822 obf: bootstrap.wt._smx._bcg
ClientScriptOpCode._worldmap_3dview_active.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6688.sceneManager.method_1810();
    if (var1 !== null && (var1 as typeof var1 & { method_1818: () => unknown }).method_1818()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._rjd._bcg
ClientScriptOpCode._worldmap_3dview_setlighting.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 5;
    const var1 = arg0.field_2679[arg0.field_2680] / 100;
    const var2 = arg0.field_2679[arg0.field_2680 + 1] / 100;
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    const var6 = field_6688.sceneManager.method_1810();
    if (var6 !== null) {
        (var6 as typeof var6 & { method_3938: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number) => void }).method_3938(
            var1,
            var2,
            var3,
            var4,
            var5
        );
    }
};

// 822 obf: bootstrap.wt._riw._bcg
ClientScriptOpCode._worldmap_3dview_setloddistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === 0) {
        LODConstants.setWorldMapDistanceForHigh(var2);
    } else if (var1 === 1) {
        LODConstants.setWorldMapDistanceForMedium(var2);
    } else if (var1 === 2) {
        LODConstants.setWorldMapDistanceForLow(var2);
    }
};

// 822 obf: bootstrap.wt._smz._bcg
ClientScriptOpCode._worldmap_3dview_getloddistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 === 0) {
        arg0.field_2679[arg0.field_2680++] = LODConstants.getWorldMapDistanceForHigh();
    } else if (var1 === 1) {
        arg0.field_2679[arg0.field_2680++] = LODConstants.getWorldMapDistanceForMedium();
    } else if (var1 === 2) {
        arg0.field_2679[arg0.field_2680++] = LODConstants.getWorldMapDistanceForLow();
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
    }
};

// 822 obf: bootstrap.wt._riz._bcg
ClientScriptOpCode._worldmap_3dview_settextfont.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 === MapOverlayManager.field_4041) {
        field_6688.field_3364.method_3817(var2);
    } else if (var1 === MapOverlayManager.field_4042) {
        field_6688.field_3364.method_3818(var2);
    } else if (var1 === MapOverlayManager.field_4043) {
        field_6688.field_3364.method_3819(var2);
    }
};

// 822 obf: bootstrap.wt._snb._bcg
ClientScriptOpCode._worldmap_3dview_gettextfont.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    let var2 = undefined;
    if (var1 === MapOverlayManager.field_4041) {
        var2 = field_6688.field_3364.getTextFontIDSmall();
    } else if (var1 === MapOverlayManager.field_4042) {
        var2 = field_6688.field_3364.getTextFontIDMedium();
    } else if (var1 === MapOverlayManager.field_4043) {
        var2 = field_6688.field_3364.getTextFontIDLarge();
    }

    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var2 as number;
    }
};

// 822 obf: bootstrap.wt._rix._bcg
ClientScriptOpCode._worldmap_setcategorypriority.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    field_6688.field_3364.method_3815(var1, var2);
};

// 822 obf: bootstrap.wt._sna._bcg
ClientScriptOpCode._worldmap_getcategorypriority.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = field_6688.field_3364.method_3816(var1) as number;
};

// 822 obf: bootstrap.wt._smy._bcg
ClientScriptOpCode._worldmap_3dview_getcoordfine.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = field_6688.sceneManager.method_1810();
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    const var4 = arg0.field_2679[arg0.field_2680 + 2];
    let var5 = field_6688.field_3364.method_3830(var2, var3, var4);
    if (var5 === undefined) {
        var5 = null;
    }
    arg0.field_2681[arg0.field_2682++] = var5 as string;
};

// 822 obf: bootstrap.wt._snd._bcg
ClientScriptOpCode._worldmap_3dview_getscreenposition.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680] * MapConstants.field_1133;
    const var2 = arg0.field_2679[arg0.field_2680 + 1] * MapConstants.field_1133;
    const var3 = MapOverlayManager.method_3829(var1, 0, var2);
    arg0.field_2679[arg0.field_2680++] = Math.floor(var3.x);
    arg0.field_2679[arg0.field_2680++] = Math.floor(var3.y);
};

// 822 obf: bootstrap.wt._snz._bcg
ClientScriptOpCode._worldmap_coordinmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    arg0.field_2680 -= 2;
    let var2 = false;
    var1 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var4 = (
        WorldMapAreas.method_2309 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_2309>) &
            typeof WorldMapAreas.method_2309
    )(var1);
    if (var4 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    for (let var5 = 0; var5 < var4.length; var5++) {
        if (var4[var5].method_2295() === var3) {
            var2 = true;
            break;
        }
    }
    if (var2) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._rjw._bcg
ClientScriptOpCode._worldmap_disableelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 0;
    const var3 = field_6688.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    field_6688.field_3364.method_3811(var1, var2);
};

// 822 obf: bootstrap.wt._rju._bcg
ClientScriptOpCode._worldmap_disableelementcategory.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 0;
    field_6688.field_3364.method_3813(var1, var2);
};

// 822 obf: bootstrap.wt._rjr._bcg
ClientScriptOpCode._worldmap_disableelements.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680] === 0;
    field_6688.field_3364.method_3809(var1);
};

// 822 obf: bootstrap.wt._sop._bcg
ClientScriptOpCode._worldmap_findnearestelement.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = field_6688.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var3 = new CoordGrid(arg0.field_2679[arg0.field_2680 + 1]);
    const var4 = field_6688.field_3364.method_3835(var2, var3);
    if (var4 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var4.pack();
    }
};

// 822 obf: bootstrap.wt._rjo._bcg
ClientScriptOpCode._worldmap_flashelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6688.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    field_6688.field_3364.method_3831(var1);
};

// 822 obf: bootstrap.wt._rjs._bcg
ClientScriptOpCode._worldmap_flashelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6688.field_3364.method_3832(var1);
};

// 822 obf: bootstrap.wt._tcw._bcg
ClientScriptOpCode._worldmap_setflashloops.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6688.field_3364.method_3820(var1);
};

// 822 obf: bootstrap.wt._tcx._bcg
ClientScriptOpCode._worldmap_setflashloops_default.execute = (arg0?: ClientScriptState): void => {
    field_6688.field_3364.method_3820(field_6688.field_3364.field_4040);
};

// 822 obf: bootstrap.wt._tcz._bcg
ClientScriptOpCode._worldmap_setflashtics.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6688.field_3364.method_3821(var1);
};

// 822 obf: bootstrap.wt._tdb._bcg
ClientScriptOpCode._worldmap_setflashtics_default.execute = (arg0?: ClientScriptState): void => {
    field_6688.field_3364.method_3821(field_6688.field_3364.field_4039);
};

// 822 obf: bootstrap.wt._tdc._bcg
ClientScriptOpCode._worldmap_perpetualflash.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680] === 1;
    field_6688.field_3364.method_3822(var1);
};

// 822 obf: bootstrap.wt._tdd._bcg
ClientScriptOpCode._worldmap_stopcurrentflashes.execute = (arg0?: ClientScriptState): void => {
    field_6688.field_3364.method_3823();
};

// 822 obf: bootstrap.wt._snp._bcg
ClientScriptOpCode._worldmap_getconfigorigin.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = WorldMapAreas.method_2312(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = var2.method_2298()!.pack();
    }
};

// 822 obf: bootstrap.wt._snr._bcg
ClientScriptOpCode._worldmap_getconfigsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = WorldMapAreas.method_2312(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        const var3 = var2.getBounds();
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMaxX: number }).displayMaxX - (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMaxZ: number }).displayMaxZ - (var3 as { displayMinZ: number }).displayMinZ;
    }
};

// 822 obf: bootstrap.wt._snt._bcg
ClientScriptOpCode._worldmap_getconfigbounds.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = WorldMapAreas.method_2312(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        const var3 = var2.getBounds(true);
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMinX: number }).displayMinX;
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMinZ: number }).displayMinZ;
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMaxX: number }).displayMaxX;
        arg0.field_2679[arg0.field_2680++] = (var3 as { displayMaxZ: number }).displayMaxZ;
    }
};

// 822 obf: bootstrap.wt._sob._bcg
ClientScriptOpCode._worldmap_getconfigzoom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = WorldMapAreas.method_2312(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var2.method_2301();
    }
};

// 822 obf: bootstrap.wt._son._bcg
ClientScriptOpCode._worldmap_getcurrentmap.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6688.sceneManager.method_1810();
    arg0.field_2679[arg0.field_2680++] =
        var1 !== null ? (var1 as typeof var1 & { method_3303: () => { method_2295: () => number } }).method_3303().method_2295() : -1;
};

// 822 obf: bootstrap.wt._sol._bcg
ClientScriptOpCode._worldmap_getdisableelement.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6688.field_1488.method_1505(Js5ConfigGroup_.field_640.field_614, var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    const var3 = field_6688.field_3364.method_3812(var1);
    arg0.field_2679[arg0.field_2680++] = var3 ? 0 : 1;
};

// 822 obf: bootstrap.wt._sok._bcg
ClientScriptOpCode._worldmap_getdisableelementcategory.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6688.field_3364.method_3814(var1);
    arg0.field_2679[arg0.field_2680++] = var2 ? 0 : 1;
};

// 822 obf: bootstrap.wt._soi._bcg
ClientScriptOpCode._worldmap_getdisableelements.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6688.field_3364.method_3810() ? 0 : 1;
};

// 822 obf: bootstrap.wt._rja._bcg
ClientScriptOpCode._worldmap_disabletextsize.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    if (var1 < 0 || var1 > 2) {
        return;
    }
    field_6688.field_3364.method_3824(var1, var2);
};

// 822 obf: bootstrap.wt._sne._bcg
ClientScriptOpCode._worldmap_getdisabletextsize.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 < 0 || var1 > 2) {
        arg0.field_2679[arg0.field_2680++] = 0;
        return;
    }
    arg0.field_2679[arg0.field_2680++] = field_6688.field_3364.method_3825(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._rjb._bcg
ClientScriptOpCode._worldmap_disabletype.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    if (!field_6688.field_3364.method_3826(var1, var2)) {
        return;
    }
};

// 822 obf: bootstrap.wt._sng._bcg
ClientScriptOpCode._worldmap_getdisabletype.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    let var2 = field_6688.field_3364.method_3827(var1);
    if (var2 === undefined) {
        var2 = false;
    }
    arg0.field_2679[arg0.field_2680++] = var2 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sof._bcg
ClientScriptOpCode._worldmap_getdisplaycoord.execute = (arg0: ClientScriptState): void => {
    const var1 = new CoordGrid(arg0.field_2679[--arg0.field_2680]);
    const var2 = (field_6688.sceneManager.method_1810() as { method_3303: () => { method_2306: (arg0: CoordGrid) => unknown } })
        .method_3303()
        .method_2306(var1);
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { x: number }).x;
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { field_1519: number }).field_1519;
    }
};

// 822 obf: bootstrap.wt._snj._bcg
ClientScriptOpCode._worldmap_getmap.execute = (arg0: ClientScriptState) => {
    let var1: CoordGrid | number;

    var1 = arg0.field_2679[--arg0.field_2680];
    var1 = new CoordGrid(0, (var1 >> 14) & 16383, var1 & 16383);
    const var2 = (
        WorldMapAreas.method_2310 as ((arg0: typeof var1) => ReturnType<typeof WorldMapAreas.method_2310>) &
            typeof WorldMapAreas.method_2310
    )(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var2.method_2295();
    }
};

// 822 obf: bootstrap.wt._snl._bcg
ClientScriptOpCode._worldmap_getmapname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = WorldMapAreas.method_2312(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    if (var2 === undefined || var2.method_2297() === undefined) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = var2.method_2297()!;
    }
};

// 822 obf: bootstrap.wt._snm._bcg
ClientScriptOpCode._worldmap_getsize.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1234 ');
};

// 822 obf: bootstrap.wt._sog._bcg
ClientScriptOpCode._worldmap_getsourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1235 ');
};

// 822 obf: bootstrap.wt._sod._bcg
ClientScriptOpCode._worldmap_getsourceposition.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1236 ');
};

// 822 obf: bootstrap.wt._snh._bcg
ClientScriptOpCode._worldmap_getzoom.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1237 ');
};

// 822 obf: bootstrap.wt._soc._bcg
ClientScriptOpCode._worldmap_isloaded.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6688.field_3364.method_570() ? 1 : 0;
};

// 822 obf: bootstrap.wt._rjl._bcg
ClientScriptOpCode._worldmap_jumptodisplaycoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1238 ');
};

// 822 obf: bootstrap.wt._rjj._bcg
ClientScriptOpCode._worldmap_jumptosourcecoord.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1239 ');
};

// 822 obf: bootstrap.wt._tcu._bcg
ClientScriptOpCode._worldmap_jumptodisplaycoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1240 ');
};

// 822 obf: bootstrap.wt._tcs._bcg
ClientScriptOpCode._worldmap_jumptosourcecoord_instant.execute = (arg0?: ClientScriptState): void => {
    throw new Error('1241 ');
};

// 822 obf: bootstrap.wt._snx._bcg
ClientScriptOpCode._worldmap_listelement_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6688.field_3364.method_3834();
    if (var1 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var1.field_4035 as number;
        arg0.field_2679[arg0.field_2680++] = var1.field_4036 as number;
    }
};

// 822 obf: bootstrap.wt._snv._bcg
ClientScriptOpCode._worldmap_listelement_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6688.field_3364.method_3833();
    if (var1 === undefined) {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = -1;
    } else {
        arg0.field_2679[arg0.field_2680++] = var1.field_4035 as number;
        arg0.field_2679[arg0.field_2680++] = var1.field_4036 as number;
    }
};

// 822 obf: bootstrap.wt._rjh._bcg
ClientScriptOpCode._worldmap_setmap.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    method_5220(var1);
};

// 822 obf: bootstrap.wt._rjn._bcg
ClientScriptOpCode._worldmap_setmap_coord.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    let var2: CoordGrid | number = arg0.field_2679[arg0.field_2680 + 1];
    var2 = new CoordGrid(var2);
    method_5220(var1, var2);
};

// 822 obf: bootstrap.wt._rjp._bcg
ClientScriptOpCode._worldmap_setmap_coord_override.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    let var2: CoordGrid | number = arg0.field_2679[arg0.field_2680 + 1];
    var2 = new CoordGrid(var2);
    method_5220(var1, var2);
};

// 822 obf: bootstrap.bia.c
method_5220 = (arg0: number, arg1?: CoordGrid) => {
    const var1 = field_6688.field_1653.method_2354();
    let var2 = field_6688.sceneManager.method_3934(arg0, true);
    if (!var2 && arg1 !== undefined) {
        var2 = field_6688.sceneManager.method_3935(arg1);
    }
    if (!var2) {
        if (!field_6688.sceneManager.method_3936(arg0, var1, false, true)) {
            if (arg1 !== undefined) {
                if (!field_6688.sceneManager.method_3282(arg1, var1, false, true)) {
                    return;
                }
            }
        }
    }
    const var3 = field_6688.sceneManager.method_1810();
    (var3 as { method_3937: (arg0: boolean) => void }).method_3937(true);
    (var3 as { method_2362: (arg0: boolean) => void }).method_2362(true);
    const var4 = WorldMapAreas.method_2312(arg0);
    if (var4 === undefined || var4 === null) {
        return;
    }
    const var5 = (var3 as { method_2354: () => unknown }).method_2354();
    (var5 as { method_526: (arg0: number, arg1: number) => void }).method_526(var4.method_2299(), 0);
    field_6688.field_3364.method_1635(
        var3 as { method_3937: (arg0: boolean) => void; method_2362: (arg0: boolean) => void; method_2354: () => { method_526: unknown } }
    );
};
