import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_104 } from '../../unidentified/class_104';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 854 obf: bootstrap.cbk
export class Js5NetQueue {
    // 854 obf: bootstrap.cbk._oq
    readonly method_1126: (arg0: ClientSocket, arg1: boolean) => void;

    // 854 obf: bootstrap.cbk._pd
    readonly method_1127: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 854 obf: bootstrap.cbk._pf
    readonly method_1128: () => boolean;

    // 854 obf: bootstrap.cbk._pg
    readonly method_1129: () => boolean;

    // 854 obf: bootstrap.cbk._pi
    readonly method_1130: () => number;

    // 854 obf: bootstrap.cbk._pk
    readonly method_1131: () => number;

    // 854 obf: bootstrap.cbk._po
    readonly method_1132: () => void;

    // 854 obf: bootstrap.cbk._pr
    readonly method_1133: () => void;

    // 854 obf: bootstrap.cbk._ps
    readonly method_1134: () => void;

    // 854 obf: bootstrap.cbk._pu
    service: () => boolean;

    // 854 obf: bootstrap.cbk.<init>
    constructor(arg0?: unknown) {
        let method_7711: () => boolean;
        let method_7712: () => boolean;
        let method_7713: () => number;
        let method_7714: () => number;
        let method_7719: (arg0: class_104, arg1: number) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue<class_104>(false);
        const var16 = new IndexedList<class_104>();
        const var17 = new ArrayQueue<class_104>(false);
        const var18 = new IndexedList<class_104>();
        let var19: ClientSocket | null = null;
        let var20: number;
        const var21 = Packet(6);
        const var22 = Packet(var13);
        const var23 = Packet(var14);
        let var24 = 0;
        let var25: class_104 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_7711 = (): boolean => {
            return method_7713() >= var10;
        };
        method_7712 = (): boolean => {
            return method_7714() >= var11;
        };
        method_7713 = (): number => {
            return var15.method_68() + var16.getSize();
        };
        method_7714 = (): number => {
            return var17.method_68() + var18.getSize();
        };
        this.method_1126 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_149(Js5NetMessageType.field_1158);
            var21.method_152(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_149(Js5NetMessageType.field_1155);
            } else {
                var21.method_149(Js5NetMessageType.field_1156);
            }
            var19.write(var21.getData());
            var19.method_1076();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1 = var16.method_517(); var1 !== undefined; var1 = var16.method_518()) {
                var16.remove();
                var1.method_1120();
                var15.method_1069(var1);
            }
            for (let var2 = var18.method_517(); var2 !== undefined; var2 = var18.method_518()) {
                var18.remove();
                var2.method_1120();
                var17.method_1069(var2);
            }
        };
        this.method_1127 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_7711()) {
                    return false;
                } else {
                    const var1_2: class_104 = new (
                        class_104 as (new (arg0: {
                            field_1147: unknown;
                            field_587: unknown;
                            field_1149: number;
                            field_1148: {};
                            method_1114: unknown;
                            field_1150: unknown;
                            priority: unknown;
                        }) => class_104) &
                            typeof class_104
                    )({
                        field_1147: arg0,
                        field_587: arg1,
                        field_1149: arg2,
                        field_1148: arg3,
                        method_1114: arg4,
                        field_1150: arg5,
                        priority: arg6
                    });
                    var15.method_1069(var1_2);
                    return true;
                }
            } else if (method_7712()) {
                return false;
            } else {
                const var2_2: class_104 = new (
                    class_104 as (new (arg0: {
                        field_1147: unknown;
                        field_587: unknown;
                        field_1149: number;
                        field_1148: boolean;
                        method_1114: unknown;
                        field_1150: unknown;
                        priority: unknown;
                    }) => class_104) &
                        typeof class_104
                )({
                    field_1147: arg0,
                    field_587: arg1,
                    field_1149: arg2,
                    field_1148: arg3,
                    method_1114: arg4,
                    field_1150: arg5,
                    priority: arg6
                });
                var17.method_1069(var2_2);
                return true;
            }
        };
        this.method_1128 = method_7711;
        this.method_1129 = method_7712;
        this.method_1130 = method_7713;
        this.method_1131 = method_7714;
        this.method_1132 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_1133 = () => {
            var27 = 0;
        };
        this.method_1134 = () => {
            var19 = null;
        };
        this.service = () => {
            if (var20 < Date.now() - 3e4) {
                if (var19 !== null) {
                    var19.close();
                }
                var19 = null;
            }
            if (var19 === null) {
                if (method_7713() === 0 && method_7714() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1 = var15.method_1070(); var1 != undefined; var1 = var15.method_1070()) {
                    method_7719(var1, Js5NetMessageType.field_1154);
                    var16.method_842(var1);
                }
                for (let var2 = var17.method_1070(); var2 != undefined; var2 = var17.method_1070()) {
                    method_7719(var2, Js5NetMessageType.field_1153);
                    var18.method_842(var2);
                }
                var19.method_1076();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_1072();
                        if (var4_2 <= 0) {
                            break;
                        }
                        var20 = Date.now();
                        if (var25 === undefined) {
                            let var5_2 = var13 - var22.getPos();
                            if (var5_2 > var4_2) {
                                var5_2 = var4_2;
                            }
                            var19.read(var22, var5_2);
                            if (var22.getPos() < var13) {
                                continue;
                            }
                            var22.setPos(0);
                            const var6 = var22.g1();
                            const var7 = var22.g4();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (let var10 = var18.method_517(); var10 !== undefined; var10 = var18.method_518()) {
                                    if (var10.method_1115() === var6 && var10.method_1013() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (let var11 = var16.method_517(); var11 !== undefined; var11 = var16.method_518()) {
                                    if (var11.method_1115() === var6 && var11.method_1013() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('1003 ' + var6 + '1003 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_1118();
                        if (var12_2 === null) {
                            let var13_2 = var14 - var23.getPos();
                            if (var13_2 > var4_2) {
                                var13_2 = var4_2;
                            }
                            var19.read(var23, var13_2);
                            if (var23.getPos() < var14) {
                                continue;
                            }
                            var23.setPos(0);
                            const var14_2 = var23.g1();
                            const var15_2 = var23.g4s();
                            let var16_2 = 5;
                            if (var14_2 != Js5Compression.COMPRESSION_NONE) {
                                var16_2 = 9;
                            }
                            var25.method_1119(var15_2 + var16_2 + var25.method_1117());
                            var12_2 = var25.method_1118();
                            (var12_2 as { method_149: (arg0: number) => void }).method_149(var14_2);
                            (var12_2 as { method_153: (arg0: number) => void }).method_153(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_1117();
                        let var18_2 = var12 - var24;
                        if (var18_2 > var17_2 - var12_2.getPos()) {
                            var18_2 = var17_2 - var12_2.getPos();
                        }
                        if (var18_2 > var4_2) {
                            var18_2 = var4_2;
                        }
                        var19.read(var12_2, var18_2);
                        var24 += var18_2;
                        if (var12_2.getPos() == var17_2) {
                            var26!.remove();
                            var25.method_1121();
                            var25 = undefined;
                            var26 = undefined;
                        } else if (var24 === var12) {
                            var24 = 0;
                            var25 = undefined;
                            var26 = undefined;
                        }

                        continue;
                    }
                    return true;
                } catch ($ex) {
                    if (var19 !== null) {
                        var19.close();
                    }
                    var19 = null;
                    var25 = undefined;
                    var26 = undefined;
                    var22.setPos(0);
                    var23.setPos(0);
                    return true;
                }
            }
        };
        method_7719 = (arg0: class_104, arg1: number): void => {
            var21.setPos(0);
            var21.method_149((arg1 & 15) | ((arg0.method_976() & 15) << 4));
            var21.method_149(arg0.method_1115() as number);
            var21.method_153(arg0.method_1013() as number);
            var19!.write(var21.getData());
        };
    }
}
