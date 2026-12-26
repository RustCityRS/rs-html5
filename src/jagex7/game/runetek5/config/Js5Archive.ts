import { Priority } from '../../../constants/Priority';
import { class_108 } from '../../../unidentified/class_108';
import { class_27 } from '../../../unidentified/class_27';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 831 obf: bootstrap.bco.c
const field_4691 = 1048576;
// 831 obf: bootstrap.bco.e
const field_4692 = 200 * field_4691;
// 831 obf: bootstrap.bco.b
const field_4693 = 0.25;
// 831 obf: bootstrap.bco.a
const field_4694 = 1024 * field_4691;
// 831 obf: bootstrap.bco.d
// 831 obf: bootstrap.bco
export const Js5Archive = new class_27() as class_27 & {
    getByID(id: 0): class_108;
    JS5_CONFIG_AUDIOGROUPS?: class_108;
    JS5_CONFIG_AUDIOBUSS?: class_108;
    requiredDiskCacheSize: number;
    field_1058: class_108;
    field_1059: class_108;
    field_1060: class_108;
    field_1061: class_108;
    field_1062: class_108;
    field_1063: class_108;
    JS5_SPRITES: class_108;
    field_1064: class_108;
    field_1065: class_108;
    field_1066: class_108;
    field_1067: class_108;
    field_1068: class_108;
    field_1069: class_108;
    field_1070: class_108;
    field_1071: class_108;
    field_1072: class_108;
    field_1073: class_108;
    field_1074: class_108;
    field_1075: class_108;
    field_1076: class_108;
    field_1077: class_108;
    field_1078: class_108;
    field_1079: class_108;
    field_1080: class_108;
    field_1081: class_108;
    field_1082: class_108;
    field_1083: class_108;
    field_1084: class_108;
    field_1085: class_108;
    field_1086: class_108;
    field_1087: class_108;
    field_1088: class_108;
    field_1089: class_108;
    field_1090: class_108;
    field_1091: class_108;
};
// 831 obf: bootstrap.bco._xif
Js5Archive.requiredDiskCacheSize = 0;
// 831 obf: bootstrap.bco._xig
Js5Archive.field_1058 = Js5Archive.add(new class_108(0, Priority.LOW));
// 831 obf: bootstrap.bco._xii
Js5Archive.field_1059 = Js5Archive.add(new class_108(1, Priority.LOW));
// 831 obf: bootstrap.bco._xij
Js5Archive.field_1060 = Js5Archive.add(new class_108(2, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xik
Js5Archive.field_1061 = Js5Archive.add(new class_108(3, Priority.HIGH, true));
// 831 obf: bootstrap.bco._xim
Js5Archive.field_1062 = Js5Archive.add(new class_108(5, Priority.HIGH));
// 831 obf: bootstrap.bco._xin
Js5Archive.field_1063 = Js5Archive.add(new class_108(7, Priority.LOW));
// 831 obf: bootstrap.bco._xio
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_108(8, Priority.LOW, true));
// 831 obf: bootstrap.bco._xiq
Js5Archive.field_1064 = Js5Archive.add(new class_108(9, Priority.LOW, false, true));
// 831 obf: bootstrap.bco._xir
Js5Archive.field_1065 = Js5Archive.add(new class_108(10, Priority.field_1057));
// 831 obf: bootstrap.bco._xis
Js5Archive.field_1066 = Js5Archive.add(new class_108(12, Priority.field_1057, true, false, false, 65536));
// 831 obf: bootstrap.bco._xit
Js5Archive.field_1067 = Js5Archive.add(new class_108(13, Priority.field_1057));
// 831 obf: bootstrap.bco._kqr
Js5Archive.field_1068 = Js5Archive.add(new class_108(14));
// 831 obf: bootstrap.bco._xiu
Js5Archive.field_1069 = Js5Archive.add(new class_108(16, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xiw
Js5Archive.field_1070 = Js5Archive.add(new class_108(17, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xiy
Js5Archive.field_1071 = Js5Archive.add(new class_108(18, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xja
Js5Archive.field_1072 = Js5Archive.add(new class_108(19, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xjc
Js5Archive.field_1073 = Js5Archive.add(new class_108(20, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xje
Js5Archive.field_1074 = Js5Archive.add(new class_108(21, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xjg
Js5Archive.field_1075 = Js5Archive.add(new class_108(22, Priority.field_1057, true));
// 831 obf: bootstrap.bco._xji
Js5Archive.field_1076 = Js5Archive.add(new class_108(23, undefined, true));
// 831 obf: bootstrap.bco._xjk
Js5Archive.field_1077 = Js5Archive.add(new class_108(24, Priority.HIGH, true));
// 831 obf: bootstrap.bco._xjm
Js5Archive.field_1078 = Js5Archive.add(new class_108(25, Priority.HIGH, true));
// 831 obf: bootstrap.bco._xjo
Js5Archive.field_1079 = Js5Archive.add(new class_108(26, Priority.HIGH));
// 831 obf: bootstrap.bco._xjp
Js5Archive.field_1080 = Js5Archive.add(new class_108(27, Priority.HIGH));
// 831 obf: bootstrap.bco._xjq
Js5Archive.field_1081 = Js5Archive.add(new class_108(28, Priority.field_1057));
// 831 obf: bootstrap.bco._xjs
Js5Archive.field_1082 = Js5Archive.add(new class_108(29, Priority.HIGH));
// 831 obf: bootstrap.bco._xjt
Js5Archive.field_1083 = Js5Archive.add(new class_108(30));
// 831 obf: bootstrap.bco._xju
Js5Archive.field_1084 = Js5Archive.add(new class_108(31));
// 831 obf: bootstrap.bco._xjv
Js5Archive.field_1085 = Js5Archive.add(new class_108(32));
// 831 obf: bootstrap.bco._xjx
Js5Archive.field_1086 = Js5Archive.add(new class_108(33, undefined, true));
// 831 obf: bootstrap.bco._xjz
Js5Archive.field_1087 = Js5Archive.add(new class_108(34));
// 831 obf: bootstrap.bco._xka
Js5Archive.field_1088 = Js5Archive.add(new class_108(35, undefined, true));
// 831 obf: bootstrap.bco._xkb
Js5Archive.field_1089 = Js5Archive.add(new class_108(37, Priority.LOW, false, true));
// 831 obf: bootstrap.bco._kqq
Js5Archive.field_1090 = Js5Archive.add(new class_108(40, undefined, false, false, true));
// 831 obf: bootstrap.bco._xkc
Js5Archive.field_1091 = Js5Archive.add(new class_108(42, undefined, true));
Js5Archive.field_1090.method_465(15e4);
Js5Archive.field_1090.method_469(2048 * field_4691);
Js5Archive.method_474((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_468() === undefined) {
        return;
    }
    Js5Archive.field_1083.method_469(0);
    Js5Archive.field_1084.method_469(0);
    Js5Archive.field_1085.method_469(0);
    Js5Archive.field_1086.method_469(0);
    Js5Archive.field_1087.method_469(0);
    Js5Archive.field_1088.method_469(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.getFirst(); var4 !== undefined; var4 = Js5Archive.getNext()) {
        var4.method_467(undefined);
        if (var4 === Js5Archive.field_1090) {
            continue;
        }
        const var5 = var4.method_468();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_459();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_1090.method_467(0);
    Js5Archive.requiredDiskCacheSize = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.minDiskCacheSize = Math.ceil((var3[Priority.field_1057] + var7 * field_4693) / field_4691);
    DiskCacheSizeOption.recommendedDiskCacheSize = Math.ceil((var2 + field_4692 + field_4694) / field_4691);
    if (DiskCacheSizeOption.maxDiskCacheSize < DiskCacheSizeOption.recommendedDiskCacheSize) {
        DiskCacheSizeOption.maxDiskCacheSize = DiskCacheSizeOption.recommendedDiskCacheSize;
    }
    if (arg0 === DiskCacheSizeOption.field_896) {
        arg0 = DiskCacheSizeOption.minDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_897) {
        arg0 = DiskCacheSizeOption.recommendedDiskCacheSize;
    } else if (arg0 === DiskCacheSizeOption.field_898) {
        arg0 = DiskCacheSizeOption.maxDiskCacheSize;
    }

    let var9 = arg0 * field_4691;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4694) {
            Js5Archive.requiredDiskCacheSize = field_4694;
        }
        var9 -= Js5Archive.requiredDiskCacheSize;
        var10 = var9 - var2;
        if (var10 > field_4692) {
            Js5Archive.field_1090.method_467(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_1057]) / var7;
    if (var12 < field_4693) {
        var12 = field_4693;
    }
    for (let var13 = Js5Archive.getFirst(); var13 !== undefined; var13 = Js5Archive.getNext()) {
        if (var13 === Js5Archive.field_1090) {
            continue;
        }
        const minimumSize = var13.method_468();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_459() !== Priority.field_1057) {
            var13.method_467(Math.floor(minimumSize * var12));
        }
    }
});
