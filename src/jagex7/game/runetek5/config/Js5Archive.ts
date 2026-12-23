// 858 f.dpg, g.fqn, bootstrap.bad (module 95)
import { Js5ArchiveSet } from '../../../js5/Js5ArchiveSet';
import { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import { Priority } from '../../../constants/Priority';
import { EncodeType } from '../../../constants/EncodeType';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

const MB = 1024 * 1024;
const _200MB = 200 * MB;
const b = 0.25;
const GB = 2 * 512 * MB;
export const Js5Archive = new Js5ArchiveSet() as Js5ArchiveSet & {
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
Js5Archive.requiredDiskCacheSize = 0;
Js5Archive.JS5_ANIMS = Js5Archive.add(new Js5ArchiveSettings(0, Priority.LOW));
Js5Archive.JS5_BASES = Js5Archive.add(new Js5ArchiveSettings(1, Priority.LOW));
Js5Archive.JS5_CONFIG = Js5Archive.add(new Js5ArchiveSettings(2, Priority.HIGHEST, true));
Js5Archive.JS5_INTERFACES = Js5Archive.add(new Js5ArchiveSettings(3, Priority.HIGH, true));
Js5Archive.JS5_MAPS = Js5Archive.add(new Js5ArchiveSettings(5, Priority.HIGH));
Js5Archive.JS5_MODELS = Js5Archive.add(new Js5ArchiveSettings(7, Priority.LOW));
Js5Archive.JS5_SPRITES = Js5Archive.add(new Js5ArchiveSettings(8, Priority.LOW, true));
Js5Archive.JS5_BINARY = Js5Archive.add(new Js5ArchiveSettings(10, Priority.HIGHEST));
Js5Archive.JS5_CLIENTSCRIPTS = Js5Archive.add(new Js5ArchiveSettings(12, Priority.HIGHEST, true, undefined, false, 1 << 16));
Js5Archive.JS5_FONTMETRICS = Js5Archive.add(new Js5ArchiveSettings(13, Priority.HIGHEST));
Js5Archive.JS5_VORBIS = Js5Archive.add(new Js5ArchiveSettings(14));
Js5Archive.JS5_CONFIG_LOC = Js5Archive.add(new Js5ArchiveSettings(16, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_ENUM = Js5Archive.add(new Js5ArchiveSettings(17, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_NPC = Js5Archive.add(new Js5ArchiveSettings(18, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_OBJ = Js5Archive.add(new Js5ArchiveSettings(19, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_SEQ = Js5Archive.add(new Js5ArchiveSettings(20, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_SPOT = Js5Archive.add(new Js5ArchiveSettings(21, Priority.HIGHEST, true));
Js5Archive.JS5_CONFIG_STRUCT = Js5Archive.add(new Js5ArchiveSettings(22, Priority.HIGHEST, true));
Js5Archive.JS5_WORLDMAPDATA = Js5Archive.add(new Js5ArchiveSettings(23, undefined, true));
Js5Archive.JS5_QUICKCHAT = Js5Archive.add(new Js5ArchiveSettings(24, Priority.HIGH, true));
Js5Archive.JS5_QUICKCHAT_GLOBAL = Js5Archive.add(new Js5ArchiveSettings(25, Priority.HIGH, true));
Js5Archive.JS5_MATERIALS = Js5Archive.add(new Js5ArchiveSettings(26, Priority.HIGH));
Js5Archive.JS5_CONFIG_PARTICLE = Js5Archive.add(new Js5ArchiveSettings(27, Priority.HIGH));
Js5Archive.JS5_DEFAULTS = Js5Archive.add(new Js5ArchiveSettings(28, Priority.HIGHEST));
Js5Archive.JS5_CONFIG_BILLBOARD = Js5Archive.add(new Js5ArchiveSettings(29, Priority.HIGH));
Js5Archive.JS5_DLLS = Js5Archive.add(new Js5ArchiveSettings(30));
Js5Archive.JS5_SHADERS = Js5Archive.add(new Js5ArchiveSettings(31));
Js5Archive.JS5_LOADING_SPRITES = Js5Archive.add(new Js5ArchiveSettings(32));
Js5Archive.JS5_LOADING_SCREENS = Js5Archive.add(new Js5ArchiveSettings(33, undefined, true));
Js5Archive.JS5_LOADING_SPRITES_RAW = Js5Archive.add(new Js5ArchiveSettings(34));
Js5Archive.JS5_CUTSCENES = Js5Archive.add(new Js5ArchiveSettings(35, undefined, true));
Js5Archive.JS5_AUDIOSTREAMS = Js5Archive.add(new Js5ArchiveSettings(40, undefined, false, undefined, true));
Js5Archive.JS5_WORLDMAPLABELS = Js5Archive.add(new Js5ArchiveSettings(42, undefined, false));
Js5Archive.JS5_TEXTURES_DIFFUSE_PNG = Js5Archive.add(new Js5ArchiveSettings(43, Priority.LOW, false, EncodeType.PNG_MIPPED));
Js5Archive.JS5_TEXTURES_HDR_PNG = Js5Archive.add(new Js5ArchiveSettings(44, Priority.LOW, false, EncodeType.PNG_MIPPED));
Js5Archive.JS5_AUDIOSTREAMS.setGroupCount(150000);
Js5Archive.JS5_AUDIOSTREAMS.setMinDiskSize(2048 * MB);
Js5Archive.addDiskSizeListener((t: number) => {
    let o: number;

    if (t === undefined) {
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
    const h = 4294967295;
    let m = 0;
    const j: Record<number, number> = {};
    for (let i = Js5Archive.getFirst(); i !== undefined; i = Js5Archive.getNext()) {
        i.setDiskSize(undefined);
        if (i === Js5Archive.JS5_AUDIOSTREAMS) {
            continue;
        }
        const r = i.getMinDiskSize();
        if (r === undefined || r === 0) {
            continue;
        }
        m += r;
        let n = i.getArchivePriority();
        if (n === undefined) {
            n = h;
        }
        if (j[n] === undefined) {
            j[n] = r;
        } else {
            j[n] += r;
        }
    }
    Js5Archive.JS5_AUDIOSTREAMS.setDiskSize(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let k = 0;
    for (let n = Priority.HIGH; n <= Priority.LOW; n++) {
        k += j[n];
    }
    k += j[h];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((j[Priority.HIGHEST] + k * b) / MB);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((m + _200MB + GB) / MB);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (t === DiskCacheSizeOption.member799) {
        t = DiskCacheSizeOption.minDiskCacheSize;
    } else if (t === DiskCacheSizeOption.member798) {
        t = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (t === DiskCacheSizeOption.member800) {
        t = DiskCacheSizeOption.maxDiskCacheSize;
    }
    let q = t * MB;
    if (q > m) {
        o = q - m;
        if (o > GB) {
            Js5Archive.requiredDiskCacheSize = GB;
        }
        q -= Js5Archive.requiredDiskCacheSize;
        o = q - m;
        if (o > _200MB) {
            Js5Archive.JS5_AUDIOSTREAMS.setDiskSize(o);
        }
        return;
    }

    let g = (q - j[Priority.HIGHEST]) / k;
    if (g < b) {
        g = b;
    }
    for (let i = Js5Archive.getFirst(); i !== undefined; i = Js5Archive.getNext()) {
        if (i === Js5Archive.JS5_AUDIOSTREAMS || i.getMinDiskSize() === undefined) {
            continue;
        }
        if (i.getArchivePriority() !== Priority.HIGHEST) {
            i.setDiskSize(Math.floor(i.getMinDiskSize() * g));
        }
    }
});
