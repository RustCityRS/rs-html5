import { Priority } from '../../../constants/Priority';
import { class_136 } from '../../../unidentified/class_136';
import { class_25 } from '../../../unidentified/class_25';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 789 obf: bootstrap.hw.c
const field_4390 = 1048576;
// 789 obf: bootstrap.hw.e
const field_4391 = 200 * field_4390;
// 789 obf: bootstrap.hw.b
const field_4392 = 0.25;
// 789 obf: bootstrap.hw.a
const field_4393 = 1024 * field_4390;
// 789 obf: bootstrap.hw.d
// 789 obf: bootstrap.hw
export const Js5Archive = new class_136() as class_136 & {
    getByID(id: 0): class_25;
    JS5_CONFIG_AUDIOGROUPS?: class_25;
    JS5_CONFIG_AUDIOBUSS?: class_25;
    field_272: number;
    field_273: class_25;
    field_274: class_25;
    JS5_CONFIG: class_25;
    field_275: class_25;
    field_276: class_25;
    field_277: class_25;
    JS5_SPRITES: class_25;
    field_278: class_25;
    field_279: class_25;
    field_280: class_25;
    field_281: class_25;
    field_282: class_25;
    field_283: class_25;
    field_284: class_25;
    field_285: class_25;
    field_286: class_25;
    field_287: class_25;
    field_288: class_25;
    field_289: class_25;
    field_290: class_25;
    field_291: class_25;
    field_292: class_25;
    field_293: class_25;
    field_294: class_25;
    field_295: class_25;
    field_296: class_25;
    field_297: class_25;
    field_298: class_25;
    field_299: class_25;
    field_300: class_25;
    field_301: class_25;
    field_302: class_25;
    field_303: class_25;
    field_304: class_25;
    field_305: class_25;
    field_306: class_25;
    field_307: class_25;
};
// 789 obf: bootstrap.hw._wfu
Js5Archive.field_272 = 0;
// 789 obf: bootstrap.hw._wfw
Js5Archive.field_273 = Js5Archive.add(new class_25(0, Priority.LOW));
// 789 obf: bootstrap.hw._wfy
Js5Archive.field_274 = Js5Archive.add(new class_25(1, Priority.LOW));
// 789 obf: bootstrap.hw._wga
Js5Archive.JS5_CONFIG = Js5Archive.add(new class_25(2, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgc
Js5Archive.field_275 = Js5Archive.add(new class_25(3, Priority.HIGH, true));
// 789 obf: bootstrap.hw._wge
Js5Archive.field_276 = Js5Archive.add(new class_25(5, Priority.HIGH));
// 789 obf: bootstrap.hw._wgg
Js5Archive.field_277 = Js5Archive.add(new class_25(7, Priority.LOW));
// 789 obf: bootstrap.hw._wgi
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_25(8, Priority.LOW, true));
// 789 obf: bootstrap.hw._wgk
Js5Archive.field_278 = Js5Archive.add(new class_25(9, Priority.LOW, false, true));
// 789 obf: bootstrap.hw._wgl
Js5Archive.field_279 = Js5Archive.add(new class_25(10, Priority.HIGH));
// 789 obf: bootstrap.hw._wgn
Js5Archive.field_280 = Js5Archive.add(new class_25(12, Priority.field_265, true, false, false, 65536));
// 789 obf: bootstrap.hw._wgo
Js5Archive.field_281 = Js5Archive.add(new class_25(13, Priority.field_265));
// 789 obf: bootstrap.hw._kgo
Js5Archive.field_282 = Js5Archive.add(new class_25(14));
// 789 obf: bootstrap.hw._wgp
Js5Archive.field_283 = Js5Archive.add(new class_25(16, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgr
Js5Archive.field_284 = Js5Archive.add(new class_25(17, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgt
Js5Archive.field_285 = Js5Archive.add(new class_25(18, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgu
Js5Archive.field_286 = Js5Archive.add(new class_25(19, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgw
Js5Archive.field_287 = Js5Archive.add(new class_25(20, Priority.field_265, true));
// 789 obf: bootstrap.hw._wgy
Js5Archive.field_288 = Js5Archive.add(new class_25(21, Priority.field_265, true));
// 789 obf: bootstrap.hw._wha
Js5Archive.field_289 = Js5Archive.add(new class_25(22, Priority.field_265, true));
// 789 obf: bootstrap.hw._whc
Js5Archive.field_290 = Js5Archive.add(new class_25(23, undefined, true));
// 789 obf: bootstrap.hw._whe
Js5Archive.field_291 = Js5Archive.add(new class_25(24, Priority.HIGH, true));
// 789 obf: bootstrap.hw._whf
Js5Archive.field_292 = Js5Archive.add(new class_25(25, Priority.HIGH, true));
// 789 obf: bootstrap.hw._whh
Js5Archive.field_293 = Js5Archive.add(new class_25(26, Priority.HIGH));
// 789 obf: bootstrap.hw._whi
Js5Archive.field_294 = Js5Archive.add(new class_25(27, Priority.HIGH));
// 789 obf: bootstrap.hw._whj
Js5Archive.field_295 = Js5Archive.add(new class_25(28, Priority.field_265));
// 789 obf: bootstrap.hw._whk
Js5Archive.field_296 = Js5Archive.add(new class_25(29, Priority.HIGH));
// 789 obf: bootstrap.hw._whm
Js5Archive.field_297 = Js5Archive.add(new class_25(30));
// 789 obf: bootstrap.hw._who
Js5Archive.field_298 = Js5Archive.add(new class_25(31));
// 789 obf: bootstrap.hw._whq
Js5Archive.field_299 = Js5Archive.add(new class_25(32));
// 789 obf: bootstrap.hw._whs
Js5Archive.field_300 = Js5Archive.add(new class_25(33, undefined, true));
// 789 obf: bootstrap.hw._wht
Js5Archive.field_301 = Js5Archive.add(new class_25(34));
// 789 obf: bootstrap.hw._whv
Js5Archive.field_302 = Js5Archive.add(new class_25(35, undefined, true));
// 789 obf: bootstrap.hw._whw
Js5Archive.field_303 = Js5Archive.add(new class_25(36));
// 789 obf: bootstrap.hw._why
Js5Archive.field_304 = Js5Archive.add(new class_25(37, Priority.LOW, false, true));
// 789 obf: bootstrap.hw._whz
Js5Archive.field_305 = Js5Archive.add(new class_25(38, Priority.LOW));
// 789 obf: bootstrap.hw._wib
Js5Archive.field_306 = Js5Archive.add(new class_25(39, Priority.LOW));
// 789 obf: bootstrap.hw._kgm
Js5Archive.field_307 = Js5Archive.add(new class_25(40, undefined, false, false, true));
Js5Archive.field_307.method_219(15e4);
Js5Archive.field_307.method_221(2048 * field_4390);
Js5Archive.method_146((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_220() === undefined) {
        return;
    }
    Js5Archive.field_297.method_221(0);
    Js5Archive.field_298.method_221(0);
    Js5Archive.field_299.method_221(0);
    Js5Archive.field_300.method_221(0);
    Js5Archive.field_301.method_221(0);
    Js5Archive.field_302.method_221(0);
    Js5Archive.field_303.method_221(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.method_150(); var4 !== undefined; var4 = Js5Archive.method_151()) {
        var4.method_148(undefined);
        if (var4 === Js5Archive.field_307) {
            continue;
        }
        const var5 = var4.method_220();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_213();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_307.method_148(0);
    Js5Archive.field_272 = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.field_269 = Math.ceil((var3[Priority.field_265] + var7 * field_4392) / field_4390);
    DiskCacheSizeOption.field_270 = Math.ceil((var2 + field_4391 + field_4393) / field_4390);
    if (DiskCacheSizeOption.field_271 < DiskCacheSizeOption.field_270) {
        DiskCacheSizeOption.field_271 = DiskCacheSizeOption.field_270;
    }
    if (arg0 === DiskCacheSizeOption.field_266) {
        arg0 = DiskCacheSizeOption.field_269;
    } else if (arg0 === DiskCacheSizeOption.field_267) {
        arg0 = DiskCacheSizeOption.field_270;
    } else if (arg0 === DiskCacheSizeOption.field_268) {
        arg0 = DiskCacheSizeOption.field_271;
    }

    let var9 = arg0 * field_4390;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4393) {
            Js5Archive.field_272 = field_4393;
        }
        var9 -= Js5Archive.field_272;
        var10 = var9 - var2;
        if (var10 > field_4391) {
            Js5Archive.field_307.method_148(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_265]) / var7;
    if (var12 < field_4392) {
        var12 = field_4392;
    }
    for (let var13 = Js5Archive.method_150(); var13 !== undefined; var13 = Js5Archive.method_151()) {
        if (var13 === Js5Archive.field_307) {
            continue;
        }
        const minimumSize = var13.method_220();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_213() !== Priority.field_265) {
            var13.method_148(Math.floor(minimumSize * var12));
        }
    }
});
