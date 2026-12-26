import { EncodeType } from '../../../constants/EncodeType';
import { Priority } from '../../../constants/Priority';
import { class_45 } from '../../../unidentified/class_45';
import { class_54 } from '../../../unidentified/class_54';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 854 obf: bootstrap.btr.c
const field_4640 = 1048576;
// 854 obf: bootstrap.btr.e
const field_4641 = 200 * field_4640;
// 854 obf: bootstrap.btr.b
const field_4642 = 0.25;
// 854 obf: bootstrap.btr.a
const field_4643 = 1024 * field_4640;
// 854 obf: bootstrap.btr.d
// 854 obf: bootstrap.btr
export const Js5Archive = new class_54() as class_54 & {
    getByID(id: 0): class_45;
    JS5_CONFIG_AUDIOGROUPS?: class_45;
    JS5_CONFIG_AUDIOBUSS?: class_45;
    requiredDiskCacheSize: number;
    field_650: class_45;
    field_651: class_45;
    field_652: class_45;
    field_653: class_45;
    field_654: class_45;
    field_655: class_45;
    JS5_SPRITES: class_45;
    field_656: class_45;
    field_657: class_45;
    field_658: class_45;
    field_659: class_45;
    field_660: class_45;
    field_661: class_45;
    field_662: class_45;
    field_663: class_45;
    field_664: class_45;
    field_665: class_45;
    field_666: class_45;
    field_667: class_45;
    field_668: class_45;
    field_669: class_45;
    field_670: class_45;
    field_671: class_45;
    field_672: class_45;
    field_673: class_45;
    field_674: class_45;
    field_675: class_45;
    field_676: class_45;
    field_677: class_45;
    field_678: class_45;
    field_679: class_45;
    field_680: class_45;
    field_681: class_45;
    field_682: class_45;
    field_683: class_45;
};
// 854 obf: bootstrap.btr._xmi
Js5Archive.requiredDiskCacheSize = 0;
// 854 obf: bootstrap.btr._xmj
Js5Archive.field_650 = Js5Archive.add(new class_45(0, Priority.LOW));
// 854 obf: bootstrap.btr._xml
Js5Archive.field_651 = Js5Archive.add(new class_45(1, Priority.LOW));
// 854 obf: bootstrap.btr._xmm
Js5Archive.field_652 = Js5Archive.add(new class_45(2, Priority.field_585, true));
// 854 obf: bootstrap.btr._xmn
Js5Archive.field_653 = Js5Archive.add(new class_45(3, Priority.HIGH, true));
// 854 obf: bootstrap.btr._xmp
Js5Archive.field_654 = Js5Archive.add(new class_45(5, Priority.HIGH));
// 854 obf: bootstrap.btr._xmr
Js5Archive.field_655 = Js5Archive.add(new class_45(7, Priority.LOW));
// 854 obf: bootstrap.btr._xms
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_45(8, Priority.LOW, true));
// 854 obf: bootstrap.btr._xmu
Js5Archive.field_656 = Js5Archive.add(new class_45(10, Priority.field_585));
// 854 obf: bootstrap.btr._xmv
Js5Archive.field_657 = Js5Archive.add(new class_45(12, Priority.field_585, true, undefined, false, 65536));
// 854 obf: bootstrap.btr._xmw
Js5Archive.field_658 = Js5Archive.add(new class_45(13, Priority.field_585));
// 854 obf: bootstrap.btr._kok
Js5Archive.field_659 = Js5Archive.add(new class_45(14));
// 854 obf: bootstrap.btr._xmx
Js5Archive.field_660 = Js5Archive.add(new class_45(16, Priority.field_585, true));
// 854 obf: bootstrap.btr._xmy
Js5Archive.field_661 = Js5Archive.add(new class_45(17, Priority.field_585, true));
// 854 obf: bootstrap.btr._xmz
Js5Archive.field_662 = Js5Archive.add(new class_45(18, Priority.field_585, true));
// 854 obf: bootstrap.btr._xnb
Js5Archive.field_663 = Js5Archive.add(new class_45(19, Priority.field_585, true));
// 854 obf: bootstrap.btr._xnd
Js5Archive.field_664 = Js5Archive.add(new class_45(20, Priority.field_585, true));
// 854 obf: bootstrap.btr._xne
Js5Archive.field_665 = Js5Archive.add(new class_45(21, Priority.field_585, true));
// 854 obf: bootstrap.btr._xng
Js5Archive.field_666 = Js5Archive.add(new class_45(22, Priority.field_585, true));
// 854 obf: bootstrap.btr._xni
Js5Archive.field_667 = Js5Archive.add(new class_45(23, undefined, true));
// 854 obf: bootstrap.btr._xnk
Js5Archive.field_668 = Js5Archive.add(new class_45(24, Priority.HIGH, true));
// 854 obf: bootstrap.btr._xnm
Js5Archive.field_669 = Js5Archive.add(new class_45(25, Priority.HIGH, true));
// 854 obf: bootstrap.btr._xno
Js5Archive.field_670 = Js5Archive.add(new class_45(26, Priority.HIGH));
// 854 obf: bootstrap.btr._xnp
Js5Archive.field_671 = Js5Archive.add(new class_45(27, Priority.HIGH));
// 854 obf: bootstrap.btr._xnq
Js5Archive.field_672 = Js5Archive.add(new class_45(28, Priority.field_585));
// 854 obf: bootstrap.btr._xns
Js5Archive.field_673 = Js5Archive.add(new class_45(29, Priority.HIGH));
// 854 obf: bootstrap.btr._xnt
Js5Archive.field_674 = Js5Archive.add(new class_45(30));
// 854 obf: bootstrap.btr._xnv
Js5Archive.field_675 = Js5Archive.add(new class_45(31));
// 854 obf: bootstrap.btr._xnx
Js5Archive.field_676 = Js5Archive.add(new class_45(32));
// 854 obf: bootstrap.btr._xnz
Js5Archive.field_677 = Js5Archive.add(new class_45(33, undefined, true));
// 854 obf: bootstrap.btr._xoa
Js5Archive.field_678 = Js5Archive.add(new class_45(34));
// 854 obf: bootstrap.btr._xob
Js5Archive.field_679 = Js5Archive.add(new class_45(35, undefined, true));
// 854 obf: bootstrap.btr._koj
Js5Archive.field_680 = Js5Archive.add(new class_45(40, undefined, false, undefined, true));
// 854 obf: bootstrap.btr._xoc
Js5Archive.field_681 = Js5Archive.add(new class_45(42, undefined, false));
// 854 obf: bootstrap.btr._xod
Js5Archive.field_682 = Js5Archive.add(new class_45(43, Priority.LOW, false, EncodeType.field_649));
// 854 obf: bootstrap.btr._xof
Js5Archive.field_683 = Js5Archive.add(new class_45(44, Priority.LOW, false, EncodeType.field_649));
Js5Archive.field_680.method_537(15e4);
Js5Archive.field_680.method_541(2048 * field_4640);
Js5Archive.method_546((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_540() === undefined) {
        return;
    }
    Js5Archive.field_674.method_541(0);
    Js5Archive.field_675.method_541(0);
    Js5Archive.field_676.method_541(0);
    Js5Archive.field_677.method_541(0);
    Js5Archive.field_678.method_541(0);
    Js5Archive.field_679.method_541(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.method_517(); var4 !== undefined; var4 = Js5Archive.method_518()) {
        var4.method_539(undefined);
        if (var4 === Js5Archive.field_680) {
            continue;
        }
        const var5 = var4.method_540();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_531();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_680.method_539(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.field_585] + var7 * field_4642) / field_4640);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_4641 + field_4643) / field_4640);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_645) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_646) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_647) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_4640;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4643) {
            Js5Archive.requiredDiskCacheSize = field_4643;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_4641) {
            Js5Archive.field_680.method_539(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_585]) / var7;
    if (var12 < field_4642) {
        var12 = field_4642;
    }
    for (let var13 = Js5Archive.method_517(); var13 !== undefined; var13 = Js5Archive.method_518()) {
        if (var13 === Js5Archive.field_680) {
            continue;
        }
        const minimumSize = var13.method_540();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_531() !== Priority.field_585) {
            var13.method_539(Math.floor(minimumSize * var12));
        }
    }
});
