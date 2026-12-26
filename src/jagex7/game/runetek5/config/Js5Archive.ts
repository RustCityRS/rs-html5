import { Priority } from '../../../constants/Priority';
import { class_67 } from '../../../unidentified/class_67';
import { class_136 } from '../../../unidentified/class_136';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 783 obf: bootstrap.qj.c
const field_4573 = 1048576;
// 783 obf: bootstrap.qj.e
const field_4574 = 200 * field_4573;
// 783 obf: bootstrap.qj.b
const field_4575 = 0.25;
// 783 obf: bootstrap.qj.a
const field_4576 = 1024 * field_4573;
// 783 obf: bootstrap.qj.d
// 783 obf: bootstrap.qj
export const Js5Archive = new class_67() as class_67 & {
    getByID(id: 0): class_136;
    JS5_CONFIG_AUDIOGROUPS?: class_136;
    JS5_CONFIG_AUDIOBUSS?: class_136;
    field_991: number;
    field_992: class_136;
    field_993: class_136;
    JS5_CONFIG: class_136;
    field_994: class_136;
    field_995: class_136;
    field_996: class_136;
    JS5_SPRITES: class_136;
    field_997: class_136;
    field_998: class_136;
    field_999: class_136;
    field_1000: class_136;
    field_1001: class_136;
    field_1002: class_136;
    field_1003: class_136;
    field_1004: class_136;
    field_1005: class_136;
    field_1006: class_136;
    field_1007: class_136;
    field_1008: class_136;
    field_1009: class_136;
    field_1010: class_136;
    field_1011: class_136;
    field_1012: class_136;
    field_1013: class_136;
    field_1014: class_136;
    field_1015: class_136;
    field_1016: class_136;
    field_1017: class_136;
    field_1018: class_136;
    field_1019: class_136;
    field_1020: class_136;
    field_1021: class_136;
    field_1022: class_136;
    field_1023: class_136;
    field_1024: class_136;
    field_1025: class_136;
    field_1026: class_136;
};
// 783 obf: bootstrap.qj._vsf
Js5Archive.field_991 = 0;
// 783 obf: bootstrap.qj._vsh
Js5Archive.field_992 = Js5Archive.add(new class_136(0, Priority.LOW));
// 783 obf: bootstrap.qj._vsj
Js5Archive.field_993 = Js5Archive.add(new class_136(1, Priority.LOW));
// 783 obf: bootstrap.qj._vsl
Js5Archive.JS5_CONFIG = Js5Archive.add(new class_136(2, Priority.field_588, true));
// 783 obf: bootstrap.qj._vsm
Js5Archive.field_994 = Js5Archive.add(new class_136(3, Priority.HIGH, true));
// 783 obf: bootstrap.qj._vsn
Js5Archive.field_995 = Js5Archive.add(new class_136(5, Priority.HIGH));
// 783 obf: bootstrap.qj._vsp
Js5Archive.field_996 = Js5Archive.add(new class_136(7, Priority.LOW));
// 783 obf: bootstrap.qj._vsq
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_136(8, Priority.LOW, true));
// 783 obf: bootstrap.qj._vss
Js5Archive.field_997 = Js5Archive.add(new class_136(9, Priority.LOW, false, true));
// 783 obf: bootstrap.qj._vst
Js5Archive.field_998 = Js5Archive.add(new class_136(10, Priority.HIGH));
// 783 obf: bootstrap.qj._vsu
Js5Archive.field_999 = Js5Archive.add(new class_136(12, Priority.field_588, true, false, false, 65536));
// 783 obf: bootstrap.qj._vsw
Js5Archive.field_1000 = Js5Archive.add(new class_136(13, Priority.field_588));
// 783 obf: bootstrap.qj._kcr
Js5Archive.field_1001 = Js5Archive.add(new class_136(14));
// 783 obf: bootstrap.qj._vsy
Js5Archive.field_1002 = Js5Archive.add(new class_136(16, Priority.field_588, true));
// 783 obf: bootstrap.qj._vsz
Js5Archive.field_1003 = Js5Archive.add(new class_136(17, Priority.field_588, true));
// 783 obf: bootstrap.qj._vta
Js5Archive.field_1004 = Js5Archive.add(new class_136(18, Priority.field_588, true));
// 783 obf: bootstrap.qj._vtb
Js5Archive.field_1005 = Js5Archive.add(new class_136(19, Priority.field_588, true));
// 783 obf: bootstrap.qj._vtd
Js5Archive.field_1006 = Js5Archive.add(new class_136(20, Priority.field_588, true));
// 783 obf: bootstrap.qj._vte
Js5Archive.field_1007 = Js5Archive.add(new class_136(21, Priority.field_588, true));
// 783 obf: bootstrap.qj._vtf
Js5Archive.field_1008 = Js5Archive.add(new class_136(22, Priority.field_588, true));
// 783 obf: bootstrap.qj._vth
Js5Archive.field_1009 = Js5Archive.add(new class_136(23, undefined, true));
// 783 obf: bootstrap.qj._vtj
Js5Archive.field_1010 = Js5Archive.add(new class_136(24, Priority.HIGH, true));
// 783 obf: bootstrap.qj._vtk
Js5Archive.field_1011 = Js5Archive.add(new class_136(25, Priority.HIGH, true));
// 783 obf: bootstrap.qj._vtm
Js5Archive.field_1012 = Js5Archive.add(new class_136(26, Priority.HIGH));
// 783 obf: bootstrap.qj._vto
Js5Archive.field_1013 = Js5Archive.add(new class_136(27, Priority.HIGH));
// 783 obf: bootstrap.qj._vtq
Js5Archive.field_1014 = Js5Archive.add(new class_136(28, Priority.field_588));
// 783 obf: bootstrap.qj._vtr
Js5Archive.field_1015 = Js5Archive.add(new class_136(29, Priority.HIGH));
// 783 obf: bootstrap.qj._vts
Js5Archive.field_1016 = Js5Archive.add(new class_136(30));
// 783 obf: bootstrap.qj._vtu
Js5Archive.field_1017 = Js5Archive.add(new class_136(31));
// 783 obf: bootstrap.qj._vtv
Js5Archive.field_1018 = Js5Archive.add(new class_136(32));
// 783 obf: bootstrap.qj._vtx
Js5Archive.field_1019 = Js5Archive.add(new class_136(33, undefined, true));
// 783 obf: bootstrap.qj._vty
Js5Archive.field_1020 = Js5Archive.add(new class_136(34));
// 783 obf: bootstrap.qj._vua
Js5Archive.field_1021 = Js5Archive.add(new class_136(35, undefined, true));
// 783 obf: bootstrap.qj._vuc
Js5Archive.field_1022 = Js5Archive.add(new class_136(36));
// 783 obf: bootstrap.qj._vue
Js5Archive.field_1023 = Js5Archive.add(new class_136(37, Priority.LOW, false, true));
// 783 obf: bootstrap.qj._vug
Js5Archive.field_1024 = Js5Archive.add(new class_136(38, Priority.LOW));
// 783 obf: bootstrap.qj._vui
Js5Archive.field_1025 = Js5Archive.add(new class_136(39, Priority.LOW));
// 783 obf: bootstrap.qj._kcq
Js5Archive.field_1026 = Js5Archive.add(new class_136(40, undefined, false, false, true));
Js5Archive.field_1026.method_403(15e4);
Js5Archive.field_1026.method_407(2048 * field_4573);
Js5Archive.method_796((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_406() === undefined) {
        return;
    }
    Js5Archive.field_1016.method_407(0);
    Js5Archive.field_1017.method_407(0);
    Js5Archive.field_1018.method_407(0);
    Js5Archive.field_1019.method_407(0);
    Js5Archive.field_1020.method_407(0);
    Js5Archive.field_1021.method_407(0);
    Js5Archive.field_1022.method_407(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.method_386(); var4 !== undefined; var4 = Js5Archive.method_387()) {
        var4.method_405(undefined);
        if (var4 === Js5Archive.field_1026) {
            continue;
        }
        const var5 = var4.method_406();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_397();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_1026.method_405(0);
    Js5Archive.field_991 = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.field_988 = Math.ceil((var3[Priority.field_588] + var7 * field_4575) / field_4573);
    DiskCacheSizeOption.field_989 = Math.ceil((var2 + field_4574 + field_4576) / field_4573);
    if (DiskCacheSizeOption.field_990 < DiskCacheSizeOption.field_989) {
        DiskCacheSizeOption.field_990 = DiskCacheSizeOption.field_989;
    }
    if (arg0 === DiskCacheSizeOption.field_985) {
        arg0 = DiskCacheSizeOption.field_988;
    } else if (arg0 === DiskCacheSizeOption.field_986) {
        arg0 = DiskCacheSizeOption.field_989;
    } else if (arg0 === DiskCacheSizeOption.field_987) {
        arg0 = DiskCacheSizeOption.field_990;
    }

    let var9 = arg0 * field_4573;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4576) {
            Js5Archive.field_991 = field_4576;
        }
        var9 -= Js5Archive.field_991;
        var10 = var9 - var2;
        if (var10 > field_4574) {
            Js5Archive.field_1026.method_405(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_588]) / var7;
    if (var12 < field_4575) {
        var12 = field_4575;
    }
    for (let var13 = Js5Archive.method_386(); var13 !== undefined; var13 = Js5Archive.method_387()) {
        if (var13 === Js5Archive.field_1026) {
            continue;
        }
        const minimumSize = var13.method_406();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_397() !== Priority.field_588) {
            var13.method_405(Math.floor(minimumSize * var12));
        }
    }
});
