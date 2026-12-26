import { Priority } from '../../../constants/Priority';
import { class_114 } from '../../../unidentified/class_114';
import { class_139 } from '../../../unidentified/class_139';
import { DiskCacheSizeOption } from '../clientoptions/options/DiskCacheSizeOption';

// 780 obf: bootstrap.bkx.c
const field_4610 = 1048576;
// 780 obf: bootstrap.bkx.e
const field_4611 = 200 * field_4610;
// 780 obf: bootstrap.bkx.b
const field_4612 = 0.25;
// 780 obf: bootstrap.bkx.a
const field_4613 = 1024 * field_4610;
// 780 obf: bootstrap.bkx.d
// 780 obf: bootstrap.bkx
export const Js5Archive = new class_114() as class_114 & {
    getByID(id: 0): class_139;
    JS5_CONFIG_AUDIOGROUPS?: class_139;
    JS5_CONFIG_AUDIOBUSS?: class_139;
    field_871: number;
    field_872: class_139;
    field_873: class_139;
    JS5_CONFIG: class_139;
    field_874: class_139;
    field_875: class_139;
    field_876: class_139;
    JS5_SPRITES: class_139;
    field_877: class_139;
    field_878: class_139;
    field_879: class_139;
    field_880: class_139;
    field_881: class_139;
    field_882: class_139;
    field_883: class_139;
    field_884: class_139;
    field_885: class_139;
    field_886: class_139;
    field_887: class_139;
    field_888: class_139;
    field_889: class_139;
    field_890: class_139;
    field_891: class_139;
    field_892: class_139;
    field_893: class_139;
    field_894: class_139;
    field_895: class_139;
    field_896: class_139;
    field_897: class_139;
    field_898: class_139;
    field_899: class_139;
    field_900: class_139;
    field_901: class_139;
    field_902: class_139;
    field_903: class_139;
    field_904: class_139;
    field_905: class_139;
    field_906: class_139;
};
// 780 obf: bootstrap.bkx._vrh
Js5Archive.field_871 = 0;
// 780 obf: bootstrap.bkx._vri
Js5Archive.field_872 = Js5Archive.add(new class_139(0, Priority.LOW));
// 780 obf: bootstrap.bkx._vrj
Js5Archive.field_873 = Js5Archive.add(new class_139(1, Priority.LOW));
// 780 obf: bootstrap.bkx._vrk
Js5Archive.JS5_CONFIG = Js5Archive.add(new class_139(2, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vrl
Js5Archive.field_874 = Js5Archive.add(new class_139(3, Priority.HIGH, true));
// 780 obf: bootstrap.bkx._vrm
Js5Archive.field_875 = Js5Archive.add(new class_139(5, Priority.HIGH));
// 780 obf: bootstrap.bkx._vro
Js5Archive.field_876 = Js5Archive.add(new class_139(7, Priority.LOW));
// 780 obf: bootstrap.bkx._vrq
Js5Archive.JS5_SPRITES = Js5Archive.add(new class_139(8, Priority.LOW, true));
// 780 obf: bootstrap.bkx._vrs
Js5Archive.field_877 = Js5Archive.add(new class_139(9, Priority.LOW, false, true));
// 780 obf: bootstrap.bkx._vrt
Js5Archive.field_878 = Js5Archive.add(new class_139(10, Priority.HIGH));
// 780 obf: bootstrap.bkx._vru
Js5Archive.field_879 = Js5Archive.add(new class_139(12, Priority.field_325, true, false, false, 65536));
// 780 obf: bootstrap.bkx._vrw
Js5Archive.field_880 = Js5Archive.add(new class_139(13, Priority.field_325));
// 780 obf: bootstrap.bkx._kco
Js5Archive.field_881 = Js5Archive.add(new class_139(14));
// 780 obf: bootstrap.bkx._vry
Js5Archive.field_882 = Js5Archive.add(new class_139(16, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsa
Js5Archive.field_883 = Js5Archive.add(new class_139(17, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsb
Js5Archive.field_884 = Js5Archive.add(new class_139(18, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsc
Js5Archive.field_885 = Js5Archive.add(new class_139(19, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vse
Js5Archive.field_886 = Js5Archive.add(new class_139(20, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsg
Js5Archive.field_887 = Js5Archive.add(new class_139(21, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsi
Js5Archive.field_888 = Js5Archive.add(new class_139(22, Priority.field_325, true));
// 780 obf: bootstrap.bkx._vsk
Js5Archive.field_889 = Js5Archive.add(new class_139(23, undefined, true));
// 780 obf: bootstrap.bkx._vsl
Js5Archive.field_890 = Js5Archive.add(new class_139(24, Priority.HIGH, true));
// 780 obf: bootstrap.bkx._vsn
Js5Archive.field_891 = Js5Archive.add(new class_139(25, Priority.HIGH, true));
// 780 obf: bootstrap.bkx._vsp
Js5Archive.field_892 = Js5Archive.add(new class_139(26, Priority.HIGH));
// 780 obf: bootstrap.bkx._vsr
Js5Archive.field_893 = Js5Archive.add(new class_139(27, Priority.HIGH));
// 780 obf: bootstrap.bkx._vst
Js5Archive.field_894 = Js5Archive.add(new class_139(28, Priority.field_325));
// 780 obf: bootstrap.bkx._vsu
Js5Archive.field_895 = Js5Archive.add(new class_139(29, Priority.HIGH));
// 780 obf: bootstrap.bkx._vsv
Js5Archive.field_896 = Js5Archive.add(new class_139(30));
// 780 obf: bootstrap.bkx._vsx
Js5Archive.field_897 = Js5Archive.add(new class_139(31));
// 780 obf: bootstrap.bkx._vsz
Js5Archive.field_898 = Js5Archive.add(new class_139(32));
// 780 obf: bootstrap.bkx._vtb
Js5Archive.field_899 = Js5Archive.add(new class_139(33, undefined, true));
// 780 obf: bootstrap.bkx._vtc
Js5Archive.field_900 = Js5Archive.add(new class_139(34));
// 780 obf: bootstrap.bkx._vtd
Js5Archive.field_901 = Js5Archive.add(new class_139(35, undefined, true));
// 780 obf: bootstrap.bkx._vte
Js5Archive.field_902 = Js5Archive.add(new class_139(36));
// 780 obf: bootstrap.bkx._vtg
Js5Archive.field_903 = Js5Archive.add(new class_139(37, Priority.LOW, false, true));
// 780 obf: bootstrap.bkx._vti
Js5Archive.field_904 = Js5Archive.add(new class_139(38, Priority.LOW));
// 780 obf: bootstrap.bkx._vtk
Js5Archive.field_905 = Js5Archive.add(new class_139(39, Priority.LOW));
// 780 obf: bootstrap.bkx._kcm
Js5Archive.field_906 = Js5Archive.add(new class_139(40, undefined, false, false, true));
Js5Archive.field_906.method_428(15e4);
Js5Archive.field_906.method_432(2048 * field_4610);
Js5Archive.method_679((arg0?: number) => {
    if (arg0 === undefined) {
        return;
    }
    if (Js5Archive.getByID(0).method_431() === undefined) {
        return;
    }
    Js5Archive.field_896.method_432(0);
    Js5Archive.field_897.method_432(0);
    Js5Archive.field_898.method_432(0);
    Js5Archive.field_899.method_432(0);
    Js5Archive.field_900.method_432(0);
    Js5Archive.field_901.method_432(0);
    Js5Archive.field_902.method_432(0);
    const var1 = 0xffffffff;
    let var2 = 0;
    const var3: Record<number, number> = {};
    for (let var4 = Js5Archive.method_382(); var4 !== undefined; var4 = Js5Archive.method_383()) {
        var4.method_430(undefined);
        if (var4 === Js5Archive.field_906) {
            continue;
        }
        const var5 = var4.method_431();
        if (var5 === undefined || var5 === 0) {
            continue;
        }
        var2 += var5;
        let var6 = var4.method_422();
        if (var6 === undefined) {
            var6 = var1;
        }
        if (var3[var6] === undefined) {
            var3[var6] = var5;
        } else {
            var3[var6] += var5;
        }
    }
    Js5Archive.field_906.method_430(0);
    Js5Archive.field_871 = 0;
    let var7 = 0;
    for (let var8: number = Priority.HIGH; var8 <= Priority.LOW; var8++) {
        var7 += var3[var8];
    }
    var7 += var3[var1];
    DiskCacheSizeOption.field_850 = Math.ceil((var3[Priority.field_325] + var7 * field_4612) / field_4610);
    DiskCacheSizeOption.field_851 = Math.ceil((var2 + field_4611 + field_4613) / field_4610);
    if (DiskCacheSizeOption.field_852 < DiskCacheSizeOption.field_851) {
        DiskCacheSizeOption.field_852 = DiskCacheSizeOption.field_851;
    }
    if (arg0 === DiskCacheSizeOption.field_847) {
        arg0 = DiskCacheSizeOption.field_850;
    } else if (arg0 === DiskCacheSizeOption.field_848) {
        arg0 = DiskCacheSizeOption.field_851;
    } else if (arg0 === DiskCacheSizeOption.field_849) {
        arg0 = DiskCacheSizeOption.field_852;
    }

    let var9 = arg0 * field_4610;
    if (var9 > var2) {
        let var10 = var9 - var2;
        if (var10 > field_4613) {
            Js5Archive.field_871 = field_4613;
        }
        var9 -= Js5Archive.field_871;
        var10 = var9 - var2;
        if (var10 > field_4611) {
            Js5Archive.field_906.method_430(var10);
        }
        return;
    }
    const var11 = 0;
    let var12 = (var9 - var3[Priority.field_325]) / var7;
    if (var12 < field_4612) {
        var12 = field_4612;
    }
    for (let var13 = Js5Archive.method_382(); var13 !== undefined; var13 = Js5Archive.method_383()) {
        if (var13 === Js5Archive.field_906) {
            continue;
        }
        const minimumSize = var13.method_431();
        if (minimumSize === undefined) {
            continue;
        }
        if (var13.method_422() !== Priority.field_325) {
            var13.method_430(Math.floor(minimumSize * var12));
        }
    }
});
