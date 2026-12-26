import { Priority } from '../../../constants/Priority';
import { class_86 } from '../../../unidentified/class_86';
import { class_41 } from '../../../unidentified/class_41';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 822 obf: bootstrap.bxi.c
const field_4537 = 1048576;
// 822 obf: bootstrap.bxi.e
const field_4538 = 200 * field_4537;
// 822 obf: bootstrap.bxi.b
const field_4539 = 0.25;
// 822 obf: bootstrap.bxi.a
const field_4540 = 1024 * field_4537;
// 822 obf: bootstrap.bxi.d
// 822 obf: bootstrap.bxi
export const Js5Archive = new class_41() as class_41 & {
    getByID(id: 0): class_86;
    JS5_CONFIG_AUDIOGROUPS?: class_86;
    JS5_CONFIG_AUDIOBUSS?: class_86;
    requiredDiskCacheSize: number;
    field_563: class_86;
    field_564: class_86;
    field_565: class_86;
    field_566: class_86;
    field_567: class_86;
    field_568: class_86;
    JS5_SPRITES: class_86;
    field_569: class_86;
    field_570: class_86;
    field_571: class_86;
    field_572: class_86;
    field_573: class_86;
    field_574: class_86;
    field_575: class_86;
    field_576: class_86;
    field_577: class_86;
    field_578: class_86;
    field_579: class_86;
    field_580: class_86;
    field_581: class_86;
    field_582: class_86;
    field_583: class_86;
    field_584: class_86;
    field_585: class_86;
    field_586: class_86;
    field_587: class_86;
    field_588: class_86;
    field_589: class_86;
    field_590: class_86;
    field_591: class_86;
    field_592: class_86;
    field_593: class_86;
    field_594: class_86;
    field_595: class_86;
    field_596: class_86;
    field_597: class_86;
    field_598: class_86;
};
// 822 obf: bootstrap.bxi._wxp
Js5Archive.requiredDiskCacheSize = 0;
// 822 obf: bootstrap.bxi._wxr
Js5Archive.field_563 = Js5Archive.add(new class_86(0, Priority.LOW));
// 822 obf: bootstrap.bxi._wxt
Js5Archive.field_564 = Js5Archive.add(new class_86(1, Priority.LOW));
// 822 obf: bootstrap.bxi._wxu
Js5Archive.field_565 = Js5Archive.add(new class_86(2, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wxw
Js5Archive.field_566 = Js5Archive.add(new class_86(3, Priority.HIGH, true));
// 822 obf: bootstrap.bxi._wxx
Js5Archive.field_567 = Js5Archive.add(new class_86(5, Priority.HIGH));
// 822 obf: bootstrap.bxi._wxy
Js5Archive.field_568 = Js5Archive.add(new class_86(7, Priority.LOW));
// 822 obf: bootstrap.bxi._wya
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_86(8, Priority.LOW, true));
// 822 obf: bootstrap.bxi._wyb
Js5Archive.field_569 = Js5Archive.add(new class_86(9, Priority.LOW, false, true));
// 822 obf: bootstrap.bxi._wyd
Js5Archive.field_570 = Js5Archive.add(new class_86(10, Priority.field_559));
// 822 obf: bootstrap.bxi._wye
Js5Archive.field_571 = Js5Archive.add(new class_86(12, Priority.field_559, true, false, false, 65536));
// 822 obf: bootstrap.bxi._wyf
Js5Archive.field_572 = Js5Archive.add(new class_86(13, Priority.field_559));
// 822 obf: bootstrap.bxi._kkg
Js5Archive.field_573 = Js5Archive.add(new class_86(14));
// 822 obf: bootstrap.bxi._wyh
Js5Archive.field_574 = Js5Archive.add(new class_86(16, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyj
Js5Archive.field_575 = Js5Archive.add(new class_86(17, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyk
Js5Archive.field_576 = Js5Archive.add(new class_86(18, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyl
Js5Archive.field_577 = Js5Archive.add(new class_86(19, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wym
Js5Archive.field_578 = Js5Archive.add(new class_86(20, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyn
Js5Archive.field_579 = Js5Archive.add(new class_86(21, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyo
Js5Archive.field_580 = Js5Archive.add(new class_86(22, Priority.field_559, true));
// 822 obf: bootstrap.bxi._wyq
Js5Archive.field_581 = Js5Archive.add(new class_86(23, undefined, true));
// 822 obf: bootstrap.bxi._wys
Js5Archive.field_582 = Js5Archive.add(new class_86(24, Priority.HIGH, true));
// 822 obf: bootstrap.bxi._wyu
Js5Archive.field_583 = Js5Archive.add(new class_86(25, Priority.HIGH, true));
// 822 obf: bootstrap.bxi._wyw
Js5Archive.field_584 = Js5Archive.add(new class_86(26, Priority.HIGH));
// 822 obf: bootstrap.bxi._wyx
Js5Archive.field_585 = Js5Archive.add(new class_86(27, Priority.HIGH));
// 822 obf: bootstrap.bxi._wyz
Js5Archive.field_586 = Js5Archive.add(new class_86(28, Priority.field_559));
// 822 obf: bootstrap.bxi._wza
Js5Archive.field_587 = Js5Archive.add(new class_86(29, Priority.HIGH));
// 822 obf: bootstrap.bxi._wzc
Js5Archive.field_588 = Js5Archive.add(new class_86(30));
// 822 obf: bootstrap.bxi._wze
Js5Archive.field_589 = Js5Archive.add(new class_86(31));
// 822 obf: bootstrap.bxi._wzf
Js5Archive.field_590 = Js5Archive.add(new class_86(32));
// 822 obf: bootstrap.bxi._wzg
Js5Archive.field_591 = Js5Archive.add(new class_86(33, undefined, true));
// 822 obf: bootstrap.bxi._wzi
Js5Archive.field_592 = Js5Archive.add(new class_86(34));
// 822 obf: bootstrap.bxi._wzk
Js5Archive.field_593 = Js5Archive.add(new class_86(35, undefined, true));
// 822 obf: bootstrap.bxi._wzl
Js5Archive.field_594 = Js5Archive.add(new class_86(37, Priority.LOW, false, true));
// 822 obf: bootstrap.bxi._wzm
Js5Archive.field_595 = Js5Archive.add(new class_86(38, Priority.LOW));
// 822 obf: bootstrap.bxi._wzo
Js5Archive.field_596 = Js5Archive.add(new class_86(39, Priority.LOW));
// 822 obf: bootstrap.bxi._kke
Js5Archive.field_597 = Js5Archive.add(new class_86(40, undefined, false, false, true));
// 822 obf: bootstrap.bxi._wzq
Js5Archive.field_598 = Js5Archive.add(new class_86(42, undefined, true));
Js5Archive.field_597.method_445(15e4);
Js5Archive.field_597.method_449(2048 * field_4537);
Js5Archive.method_472((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_448() === undefined) {
        return;
    }
    Js5Archive.field_588.method_449(0);
    Js5Archive.field_589.method_449(0);
    Js5Archive.field_590.method_449(0);
    Js5Archive.field_591.method_449(0);
    Js5Archive.field_592.method_449(0);
    Js5Archive.field_593.method_449(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.method_474(); var4 !== undefined; var4 = Js5Archive.method_475()) {
        var4.method_447(undefined);
        if (var4 === Js5Archive.field_597) {
            continue;
        }
        const var5 = var4.method_448();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_439();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_597.method_447(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.field_559] + var7 * field_4539) / field_4537);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_4538 + field_4540) / field_4537);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_560) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_561) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_562) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_4537;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4540) {
            Js5Archive.requiredDiskCacheSize = field_4540;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_4538) {
            Js5Archive.field_597.method_447(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_559]) / var7;
    if (var12 < field_4539) {
        var12 = field_4539;
    }
    for (let var13 = Js5Archive.method_474(); var13 !== undefined; var13 = Js5Archive.method_475()) {
        if (var13 === Js5Archive.field_597) {
            continue;
        }
        const minimumSize = var13.method_448();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_439() !== Priority.field_559) {
            var13.method_447(Math.floor(minimumSize * var12));
        }
    }
});
