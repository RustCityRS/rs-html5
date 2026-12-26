import { EncodeType } from '../../../constants/EncodeType';
import { Priority } from '../../../constants/Priority';
import { class_61 } from '../../../unidentified/class_61';
import { class_65 } from '../../../unidentified/class_65';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 855 obf: bootstrap.bbd.c
const field_4352 = 1048576;
// 855 obf: bootstrap.bbd.e
const field_4353 = 200 * field_4352;
// 855 obf: bootstrap.bbd.b
const field_4354 = 0.25;
// 855 obf: bootstrap.bbd.a
const field_4355 = 1024 * field_4352;
// 855 obf: bootstrap.bbd.d
// 855 obf: bootstrap.bbd
export const Js5Archive = new class_61() as class_61 & {
    getByID(id: 0): class_65;
    JS5_CONFIG_AUDIOGROUPS?: class_65;
    JS5_CONFIG_AUDIOBUSS?: class_65;
    requiredDiskCacheSize: number;
    field_389: class_65;
    field_390: class_65;
    field_391: class_65;
    field_392: class_65;
    field_393: class_65;
    field_394: class_65;
    JS5_SPRITES: class_65;
    field_395: class_65;
    field_396: class_65;
    field_397: class_65;
    field_398: class_65;
    field_399: class_65;
    field_400: class_65;
    field_401: class_65;
    field_402: class_65;
    field_403: class_65;
    field_404: class_65;
    field_405: class_65;
    field_406: class_65;
    field_407: class_65;
    field_408: class_65;
    field_409: class_65;
    field_410: class_65;
    field_411: class_65;
    field_412: class_65;
    field_413: class_65;
    field_414: class_65;
    field_415: class_65;
    field_416: class_65;
    field_417: class_65;
    field_418: class_65;
    field_419: class_65;
    field_420: class_65;
    field_421: class_65;
    field_422: class_65;
};
// 855 obf: bootstrap.bbd._xmo
Js5Archive.requiredDiskCacheSize = 0;
// 855 obf: bootstrap.bbd._xmq
Js5Archive.field_389 = Js5Archive.add(new class_65(0, Priority.LOW));
// 855 obf: bootstrap.bbd._xms
Js5Archive.field_390 = Js5Archive.add(new class_65(1, Priority.LOW));
// 855 obf: bootstrap.bbd._xmu
Js5Archive.field_391 = Js5Archive.add(new class_65(2, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xmw
Js5Archive.field_392 = Js5Archive.add(new class_65(3, Priority.HIGH, true));
// 855 obf: bootstrap.bbd._xmx
Js5Archive.field_393 = Js5Archive.add(new class_65(5, Priority.HIGH));
// 855 obf: bootstrap.bbd._xmy
Js5Archive.field_394 = Js5Archive.add(new class_65(7, Priority.LOW));
// 855 obf: bootstrap.bbd._xna
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_65(8, Priority.LOW, true));
// 855 obf: bootstrap.bbd._xnc
Js5Archive.field_395 = Js5Archive.add(new class_65(10, Priority.field_328));
// 855 obf: bootstrap.bbd._xne
Js5Archive.field_396 = Js5Archive.add(new class_65(12, Priority.field_328, true, undefined, false, 65536));
// 855 obf: bootstrap.bbd._xnf
Js5Archive.field_397 = Js5Archive.add(new class_65(13, Priority.field_328));
// 855 obf: bootstrap.bbd._koz
Js5Archive.field_398 = Js5Archive.add(new class_65(14));
// 855 obf: bootstrap.bbd._xnh
Js5Archive.field_399 = Js5Archive.add(new class_65(16, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xni
Js5Archive.field_400 = Js5Archive.add(new class_65(17, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xnk
Js5Archive.field_401 = Js5Archive.add(new class_65(18, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xnl
Js5Archive.field_402 = Js5Archive.add(new class_65(19, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xnm
Js5Archive.field_403 = Js5Archive.add(new class_65(20, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xnn
Js5Archive.field_404 = Js5Archive.add(new class_65(21, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xno
Js5Archive.field_405 = Js5Archive.add(new class_65(22, Priority.field_328, true));
// 855 obf: bootstrap.bbd._xnq
Js5Archive.field_406 = Js5Archive.add(new class_65(23, undefined, true));
// 855 obf: bootstrap.bbd._xnr
Js5Archive.field_407 = Js5Archive.add(new class_65(24, Priority.HIGH, true));
// 855 obf: bootstrap.bbd._xns
Js5Archive.field_408 = Js5Archive.add(new class_65(25, Priority.HIGH, true));
// 855 obf: bootstrap.bbd._xnu
Js5Archive.field_409 = Js5Archive.add(new class_65(26, Priority.HIGH));
// 855 obf: bootstrap.bbd._xnv
Js5Archive.field_410 = Js5Archive.add(new class_65(27, Priority.HIGH));
// 855 obf: bootstrap.bbd._xnx
Js5Archive.field_411 = Js5Archive.add(new class_65(28, Priority.field_328));
// 855 obf: bootstrap.bbd._xny
Js5Archive.field_412 = Js5Archive.add(new class_65(29, Priority.HIGH));
// 855 obf: bootstrap.bbd._xnz
Js5Archive.field_413 = Js5Archive.add(new class_65(30));
// 855 obf: bootstrap.bbd._xoa
Js5Archive.field_414 = Js5Archive.add(new class_65(31));
// 855 obf: bootstrap.bbd._xoc
Js5Archive.field_415 = Js5Archive.add(new class_65(32));
// 855 obf: bootstrap.bbd._xod
Js5Archive.field_416 = Js5Archive.add(new class_65(33, undefined, true));
// 855 obf: bootstrap.bbd._xof
Js5Archive.field_417 = Js5Archive.add(new class_65(34));
// 855 obf: bootstrap.bbd._xoh
Js5Archive.field_418 = Js5Archive.add(new class_65(35, undefined, true));
// 855 obf: bootstrap.bbd._kox
Js5Archive.field_419 = Js5Archive.add(new class_65(40, undefined, false, undefined, true));
// 855 obf: bootstrap.bbd._xoj
Js5Archive.field_420 = Js5Archive.add(new class_65(42, undefined, false));
// 855 obf: bootstrap.bbd._xol
Js5Archive.field_421 = Js5Archive.add(new class_65(43, Priority.LOW, false, EncodeType.field_327));
// 855 obf: bootstrap.bbd._xon
Js5Archive.field_422 = Js5Archive.add(new class_65(44, Priority.LOW, false, EncodeType.field_327));
Js5Archive.field_419.method_163(15e4);
Js5Archive.field_419.method_165(2048 * field_4352);
Js5Archive.method_126((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_164() === undefined) {
        return;
    }
    Js5Archive.field_413.method_165(0);
    Js5Archive.field_414.method_165(0);
    Js5Archive.field_415.method_165(0);
    Js5Archive.field_416.method_165(0);
    Js5Archive.field_417.method_165(0);
    Js5Archive.field_418.method_165(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.getFirst(); var4 !== undefined; var4 = Js5Archive.getNext()) {
        var4.method_128(undefined);
        if (var4 === Js5Archive.field_419) {
            continue;
        }
        const var5 = var4.method_164();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_157();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_419.method_128(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.field_328] + var7 * field_4354) / field_4352);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_4353 + field_4355) / field_4352);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_152) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_153) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_154) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_4352;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4355) {
            Js5Archive.requiredDiskCacheSize = field_4355;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_4353) {
            Js5Archive.field_419.method_128(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_328]) / var7;
    if (var12 < field_4354) {
        var12 = field_4354;
    }
    for (let var13 = Js5Archive.getFirst(); var13 !== undefined; var13 = Js5Archive.getNext()) {
        if (var13 === Js5Archive.field_419) {
            continue;
        }
        const minimumSize = var13.method_164();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_157() !== Priority.field_328) {
            var13.method_128(Math.floor(minimumSize * var12));
        }
    }
});
