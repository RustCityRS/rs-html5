import { EncodeType } from '../../../constants/EncodeType';
import { Priority } from '../../../constants/Priority';
import { Js5ArchiveSet } from '../../../js5/Js5ArchiveSet';
import { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 780 obf: g.fqn.c
const field_9054 = 1048576;
// 780 obf: g.fqn.e
const field_9055 = 200 * field_9054;
// 780 obf: g.fqn.b
const field_9056 = 0.25;
// 780 obf: g.fqn.a
const field_9057 = 1024 * field_9054;
// 780 obf: g.fqn.d
// 780 obf: g.fqn
export const Js5Archive = new Js5ArchiveSet() as Js5ArchiveSet & {
    getByID(id: 0): Js5ArchiveSettings;
    requiredDiskCacheSize: number;
    JS5_ANIMS: Js5ArchiveSettings;
    JS5_BASES: Js5ArchiveSettings;
    JS5_CONFIG: Js5ArchiveSettings;
    JS5_INTERFACES: Js5ArchiveSettings;
    JS5_MAPS: Js5ArchiveSettings;
    JS5_MODELS: Js5ArchiveSettings;
    JS5_SPRITES: Js5ArchiveSettings;
    JS5_BINARY: Js5ArchiveSettings;
    JS5_CLIENTSCRIPTS: Js5ArchiveSettings;
    JS5_FONTMETRICS: Js5ArchiveSettings;
    JS5_VORBIS: Js5ArchiveSettings;
    JS5_CONFIG_LOC: Js5ArchiveSettings;
    JS5_CONFIG_ENUM: Js5ArchiveSettings;
    JS5_CONFIG_NPC: Js5ArchiveSettings;
    JS5_CONFIG_OBJ: Js5ArchiveSettings;
    JS5_CONFIG_SEQ: Js5ArchiveSettings;
    JS5_CONFIG_SPOT: Js5ArchiveSettings;
    JS5_CONFIG_STRUCT: Js5ArchiveSettings;
    JS5_WORLDMAPDATA: Js5ArchiveSettings;
    JS5_QUICKCHAT: Js5ArchiveSettings;
    JS5_QUICKCHAT_GLOBAL: Js5ArchiveSettings;
    JS5_MATERIALS: Js5ArchiveSettings;
    JS5_CONFIG_PARTICLE: Js5ArchiveSettings;
    JS5_DEFAULTS: Js5ArchiveSettings;
    JS5_CONFIG_BILLBOARD: Js5ArchiveSettings;
    JS5_DLLS: Js5ArchiveSettings;
    JS5_SHADERS: Js5ArchiveSettings;
    JS5_LOADING_SPRITES: Js5ArchiveSettings;
    JS5_LOADING_SCREENS: Js5ArchiveSettings;
    JS5_LOADING_SPRITES_RAW: Js5ArchiveSettings;
    JS5_CUTSCENES: Js5ArchiveSettings;
    JS5_AUDIOSTREAMS: Js5ArchiveSettings;
    JS5_WORLDMAPLABELS: Js5ArchiveSettings;
    JS5_TEXTURES_DIFFUSE_PNG: Js5ArchiveSettings;
    JS5_TEXTURES_HDR_PNG: Js5ArchiveSettings;
};
// 780 obf: g.fqn._sbb
Js5Archive.requiredDiskCacheSize = 0;
// 780 obf: g.fqn._sbc
Js5Archive.JS5_ANIMS = Js5Archive.add(new Js5ArchiveSettings(0, Priority.LOW));
// 780 obf: g.fqn._sbe
Js5Archive.JS5_BASES = Js5Archive.add(new Js5ArchiveSettings(1, Priority.LOW));
// 780 obf: g.fqn._sbg
Js5Archive.JS5_CONFIG = Js5Archive.add(new Js5ArchiveSettings(2, Priority.HIGHEST, true));
// 780 obf: g.fqn._sbi
Js5Archive.JS5_INTERFACES = Js5Archive.add(new Js5ArchiveSettings(3, Priority.HIGH, true));
// 780 obf: g.fqn._sbk
Js5Archive.JS5_MAPS = Js5Archive.add(new Js5ArchiveSettings(5, Priority.HIGH));
// 780 obf: g.fqn._sbm
Js5Archive.JS5_MODELS = Js5Archive.add(new Js5ArchiveSettings(7, Priority.LOW));
// 780 obf: g.fqn._sbo
Js5Archive.JS5_SPRITES = Js5Archive.add(new Js5ArchiveSettings(8, Priority.LOW, true));
// 780 obf: g.fqn._sbq
Js5Archive.JS5_BINARY = Js5Archive.add(new Js5ArchiveSettings(10, Priority.HIGHEST));
// 780 obf: g.fqn._sbr
Js5Archive.JS5_CLIENTSCRIPTS = Js5Archive.add(new Js5ArchiveSettings(12, Priority.HIGHEST, true, undefined, false, 65536));
// 780 obf: g.fqn._sbt
Js5Archive.JS5_FONTMETRICS = Js5Archive.add(new Js5ArchiveSettings(13, Priority.HIGHEST));
// 780 obf: g.fqn._qts
Js5Archive.JS5_VORBIS = Js5Archive.add(new Js5ArchiveSettings(14));
// 780 obf: g.fqn._sbu
Js5Archive.JS5_CONFIG_LOC = Js5Archive.add(new Js5ArchiveSettings(16, Priority.HIGHEST, true));
// 780 obf: g.fqn._sbw
Js5Archive.JS5_CONFIG_ENUM = Js5Archive.add(new Js5ArchiveSettings(17, Priority.HIGHEST, true));
// 780 obf: g.fqn._sbx
Js5Archive.JS5_CONFIG_NPC = Js5Archive.add(new Js5ArchiveSettings(18, Priority.HIGHEST, true));
// 780 obf: g.fqn._sby
Js5Archive.JS5_CONFIG_OBJ = Js5Archive.add(new Js5ArchiveSettings(19, Priority.HIGHEST, true));
// 780 obf: g.fqn._sca
Js5Archive.JS5_CONFIG_SEQ = Js5Archive.add(new Js5ArchiveSettings(20, Priority.HIGHEST, true));
// 780 obf: g.fqn._scb
Js5Archive.JS5_CONFIG_SPOT = Js5Archive.add(new Js5ArchiveSettings(21, Priority.HIGHEST, true));
// 780 obf: g.fqn._scd
Js5Archive.JS5_CONFIG_STRUCT = Js5Archive.add(new Js5ArchiveSettings(22, Priority.HIGHEST, true));
// 780 obf: g.fqn._scf
Js5Archive.JS5_WORLDMAPDATA = Js5Archive.add(new Js5ArchiveSettings(23, undefined, true));
// 780 obf: g.fqn._scg
Js5Archive.JS5_QUICKCHAT = Js5Archive.add(new Js5ArchiveSettings(24, Priority.HIGH, true));
// 780 obf: g.fqn._sci
Js5Archive.JS5_QUICKCHAT_GLOBAL = Js5Archive.add(new Js5ArchiveSettings(25, Priority.HIGH, true));
// 780 obf: g.fqn._sck
Js5Archive.JS5_MATERIALS = Js5Archive.add(new Js5ArchiveSettings(26, Priority.HIGH));
// 780 obf: g.fqn._scm
Js5Archive.JS5_CONFIG_PARTICLE = Js5Archive.add(new Js5ArchiveSettings(27, Priority.HIGH));
// 780 obf: g.fqn._sco
Js5Archive.JS5_DEFAULTS = Js5Archive.add(new Js5ArchiveSettings(28, Priority.HIGHEST));
// 780 obf: g.fqn._scp
Js5Archive.JS5_CONFIG_BILLBOARD = Js5Archive.add(new Js5ArchiveSettings(29, Priority.HIGH));
// 780 obf: g.fqn._scr
Js5Archive.JS5_DLLS = Js5Archive.add(new Js5ArchiveSettings(30));
// 780 obf: g.fqn._sct
Js5Archive.JS5_SHADERS = Js5Archive.add(new Js5ArchiveSettings(31));
// 780 obf: g.fqn._scu
Js5Archive.JS5_LOADING_SPRITES = Js5Archive.add(new Js5ArchiveSettings(32));
// 780 obf: g.fqn._scw
Js5Archive.JS5_LOADING_SCREENS = Js5Archive.add(new Js5ArchiveSettings(33, undefined, true));
// 780 obf: g.fqn._scx
Js5Archive.JS5_LOADING_SPRITES_RAW = Js5Archive.add(new Js5ArchiveSettings(34));
// 780 obf: g.fqn._scy
Js5Archive.JS5_CUTSCENES = Js5Archive.add(new Js5ArchiveSettings(35, undefined, true));
// 780 obf: g.fqn._qtr
Js5Archive.JS5_AUDIOSTREAMS = Js5Archive.add(new Js5ArchiveSettings(40, undefined, false, undefined, true));
// 780 obf: g.fqn._scz
Js5Archive.JS5_WORLDMAPLABELS = Js5Archive.add(new Js5ArchiveSettings(42, undefined, false));
// 780 obf: g.fqn._sdb
Js5Archive.JS5_TEXTURES_DIFFUSE_PNG = Js5Archive.add(new Js5ArchiveSettings(43, Priority.LOW, false, EncodeType.PNG_MIPPED));
// 780 obf: g.fqn._sdc
Js5Archive.JS5_TEXTURES_HDR_PNG = Js5Archive.add(new Js5ArchiveSettings(44, Priority.LOW, false, EncodeType.PNG_MIPPED));
Js5Archive.JS5_AUDIOSTREAMS.method_6273(15e4);
Js5Archive.JS5_AUDIOSTREAMS.setMinDiskSize(2048 * field_9054);
Js5Archive.method_6266((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).getMinDiskSize() === undefined) {
        return;
    }
    Js5Archive.JS5_DLLS.setMinDiskSize(0);
    Js5Archive.JS5_SHADERS.setMinDiskSize(0);
    Js5Archive.JS5_LOADING_SPRITES.setMinDiskSize(0);
    Js5Archive.JS5_LOADING_SCREENS.setMinDiskSize(0);
    Js5Archive.JS5_LOADING_SPRITES_RAW.setMinDiskSize(0);
    Js5Archive.JS5_CUTSCENES.setMinDiskSize(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.getFirst(); var4 !== undefined; var4 = Js5Archive.getNext()) {
        var4.method_6268(undefined);
        if (var4 === Js5Archive.JS5_AUDIOSTREAMS) {
            continue;
        }
        const var5 = var4.getMinDiskSize();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.getArchivePriority();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.JS5_AUDIOSTREAMS.method_6268(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.HIGHEST] + var7 * field_9056) / field_9054);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_9055 + field_9057) / field_9054);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_8480) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_8481) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_8482) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_9054;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_9057) {
            Js5Archive.requiredDiskCacheSize = field_9057;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_9055) {
            Js5Archive.JS5_AUDIOSTREAMS.method_6268(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.HIGHEST]) / var7;
    if (var12 < field_9056) {
        var12 = field_9056;
    }
    for (let var13 = Js5Archive.getFirst(); var13 !== undefined; var13 = Js5Archive.getNext()) {
        if (var13 === Js5Archive.JS5_AUDIOSTREAMS) {
            continue;
        }
        const minimumSize = var13.getMinDiskSize();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.getArchivePriority() !== Priority.HIGHEST) {
            var13.method_6268(Math.floor(minimumSize * var12));
        }
    }
});
