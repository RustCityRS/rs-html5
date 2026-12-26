import { EncodeType } from '../../../constants/EncodeType';
import { Priority } from '../../../constants/Priority';
import { Js5ArchiveSet } from '../../../js5/Js5ArchiveSet';
import { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 858 obf: bootstrap.bad.c
const field_2880 = 1048576;
// 858 obf: bootstrap.bad.e
const field_2881 = 200 * field_2880;
// 858 obf: bootstrap.bad.b
const field_2882 = 0.25;
// 858 obf: bootstrap.bad.a
const field_2883 = 1024 * field_2880;
// 858 obf: bootstrap.bad.d
// 858 obf: bootstrap.bad
export const Js5Archive = new Js5ArchiveSet() as Js5ArchiveSet & {
    getByID(id: 0): Js5ArchiveSettings;
    JS5_CONFIG_AUDIOGROUPS?: Js5ArchiveSettings;
    JS5_CONFIG_AUDIOBUSS?: Js5ArchiveSettings;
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
// 858 obf: bootstrap.bad._xlp
Js5Archive.requiredDiskCacheSize = 0;
// 858 obf: bootstrap.bad._xlr
Js5Archive.JS5_ANIMS = Js5Archive.add(new Js5ArchiveSettings(0, Priority.LOW));
// 858 obf: bootstrap.bad._xlt
Js5Archive.JS5_BASES = Js5Archive.add(new Js5ArchiveSettings(1, Priority.LOW));
// 858 obf: bootstrap.bad._xlu
Js5Archive.JS5_CONFIG = Js5Archive.add(new Js5ArchiveSettings(2, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xlv
Js5Archive.JS5_INTERFACES = Js5Archive.add(new Js5ArchiveSettings(3, Priority.HIGH, true));
// 858 obf: bootstrap.bad._xlw
Js5Archive.JS5_MAPS = Js5Archive.add(new Js5ArchiveSettings(5, Priority.HIGH));
// 858 obf: bootstrap.bad._xly
Js5Archive.JS5_MODELS = Js5Archive.add(new Js5ArchiveSettings(7, Priority.LOW));
// 858 obf: bootstrap.bad._xma
Js5Archive.JS5_SPRITES = Js5Archive.add(new Js5ArchiveSettings(8, Priority.LOW, true));
// 858 obf: bootstrap.bad._xmc
Js5Archive.JS5_BINARY = Js5Archive.add(new Js5ArchiveSettings(10, Priority.HIGHEST));
// 858 obf: bootstrap.bad._xme
Js5Archive.JS5_CLIENTSCRIPTS = Js5Archive.add(new Js5ArchiveSettings(12, Priority.HIGHEST, true, undefined, false, 65536));
// 858 obf: bootstrap.bad._xmf
Js5Archive.JS5_FONTMETRICS = Js5Archive.add(new Js5ArchiveSettings(13, Priority.HIGHEST));
// 858 obf: bootstrap.bad._kov
Js5Archive.JS5_VORBIS = Js5Archive.add(new Js5ArchiveSettings(14));
// 858 obf: bootstrap.bad._xmg
Js5Archive.JS5_CONFIG_LOC = Js5Archive.add(new Js5ArchiveSettings(16, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmh
Js5Archive.JS5_CONFIG_ENUM = Js5Archive.add(new Js5ArchiveSettings(17, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmi
Js5Archive.JS5_CONFIG_NPC = Js5Archive.add(new Js5ArchiveSettings(18, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmj
Js5Archive.JS5_CONFIG_OBJ = Js5Archive.add(new Js5ArchiveSettings(19, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xml
Js5Archive.JS5_CONFIG_SEQ = Js5Archive.add(new Js5ArchiveSettings(20, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmn
Js5Archive.JS5_CONFIG_SPOT = Js5Archive.add(new Js5ArchiveSettings(21, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmp
Js5Archive.JS5_CONFIG_STRUCT = Js5Archive.add(new Js5ArchiveSettings(22, Priority.HIGHEST, true));
// 858 obf: bootstrap.bad._xmr
Js5Archive.JS5_WORLDMAPDATA = Js5Archive.add(new Js5ArchiveSettings(23, undefined, true));
// 858 obf: bootstrap.bad._xms
Js5Archive.JS5_QUICKCHAT = Js5Archive.add(new Js5ArchiveSettings(24, Priority.HIGH, true));
// 858 obf: bootstrap.bad._xmu
Js5Archive.JS5_QUICKCHAT_GLOBAL = Js5Archive.add(new Js5ArchiveSettings(25, Priority.HIGH, true));
// 858 obf: bootstrap.bad._xmw
Js5Archive.JS5_MATERIALS = Js5Archive.add(new Js5ArchiveSettings(26, Priority.HIGH));
// 858 obf: bootstrap.bad._xmx
Js5Archive.JS5_CONFIG_PARTICLE = Js5Archive.add(new Js5ArchiveSettings(27, Priority.HIGH));
// 858 obf: bootstrap.bad._xmy
Js5Archive.JS5_DEFAULTS = Js5Archive.add(new Js5ArchiveSettings(28, Priority.HIGHEST));
// 858 obf: bootstrap.bad._xna
Js5Archive.JS5_CONFIG_BILLBOARD = Js5Archive.add(new Js5ArchiveSettings(29, Priority.HIGH));
// 858 obf: bootstrap.bad._xnc
Js5Archive.JS5_DLLS = Js5Archive.add(new Js5ArchiveSettings(30));
// 858 obf: bootstrap.bad._xne
Js5Archive.JS5_SHADERS = Js5Archive.add(new Js5ArchiveSettings(31));
// 858 obf: bootstrap.bad._xnf
Js5Archive.JS5_LOADING_SPRITES = Js5Archive.add(new Js5ArchiveSettings(32));
// 858 obf: bootstrap.bad._xnh
Js5Archive.JS5_LOADING_SCREENS = Js5Archive.add(new Js5ArchiveSettings(33, undefined, true));
// 858 obf: bootstrap.bad._xni
Js5Archive.JS5_LOADING_SPRITES_RAW = Js5Archive.add(new Js5ArchiveSettings(34));
// 858 obf: bootstrap.bad._xnk
Js5Archive.JS5_CUTSCENES = Js5Archive.add(new Js5ArchiveSettings(35, undefined, true));
// 858 obf: bootstrap.bad._kot
Js5Archive.JS5_AUDIOSTREAMS = Js5Archive.add(new Js5ArchiveSettings(40, undefined, false, undefined, true));
// 858 obf: bootstrap.bad._xnm
Js5Archive.JS5_WORLDMAPLABELS = Js5Archive.add(new Js5ArchiveSettings(42, undefined, false));
// 858 obf: bootstrap.bad._xno
Js5Archive.JS5_TEXTURES_DIFFUSE_PNG = Js5Archive.add(new Js5ArchiveSettings(43, Priority.LOW, false, EncodeType.PNG_MIPPED));
// 858 obf: bootstrap.bad._xnp
Js5Archive.JS5_TEXTURES_HDR_PNG = Js5Archive.add(new Js5ArchiveSettings(44, Priority.LOW, false, EncodeType.PNG_MIPPED));
Js5Archive.JS5_AUDIOSTREAMS.method_376(15e4);
Js5Archive.JS5_AUDIOSTREAMS.setMinDiskSize(2048 * field_2880);
Js5Archive.method_383((arg0?: number) => {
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
        var4.method_378(undefined);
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
    Js5Archive.JS5_AUDIOSTREAMS.method_378(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.HIGHEST] + var7 * field_2882) / field_2880);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_2881 + field_2883) / field_2880);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_393) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_394) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_395) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_2880;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_2883) {
            Js5Archive.requiredDiskCacheSize = field_2883;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_2881) {
            Js5Archive.JS5_AUDIOSTREAMS.method_378(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.HIGHEST]) / var7;
    if (var12 < field_2882) {
        var12 = field_2882;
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
            var13.method_378(Math.floor(minimumSize * var12));
        }
    }
});
