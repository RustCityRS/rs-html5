import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_18 } from '../../unidentified/class_18';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 831 obf: bootstrap.bvt
export class Js5NetQueue {
    // 831 obf: bootstrap.bvt._ot
    readonly method_1269: (arg0: ClientSocket, arg1: boolean) => void;

    // 831 obf: bootstrap.bvt._ph
    readonly method_1185: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 831 obf: bootstrap.bvt._pj
    readonly method_1270: () => boolean;

    // 831 obf: bootstrap.bvt._pl
    readonly method_1271: () => boolean;

    // 831 obf: bootstrap.bvt._pn
    readonly method_1272: () => number;

    // 831 obf: bootstrap.bvt._pr
    readonly method_1273: () => number;

    // 831 obf: bootstrap.bvt._ps
    readonly method_1274: () => void;

    // 831 obf: bootstrap.bvt._pu
    readonly method_1275: () => void;

    // 831 obf: bootstrap.bvt._pv
    readonly method_1276: () => void;

    // 831 obf: bootstrap.bvt._pz
    service: () => boolean;

    // 831 obf: bootstrap.bvt.<init>
    constructor(arg0?: unknown) {
        let method_7688: () => boolean;
        let method_7689: () => boolean;
        let method_7690: () => number;
        let method_7691: () => number;
        let method_7696: (arg0: class_18, arg1: number) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue<class_18>(false);
        const var16 = new IndexedList<class_18>();
        const var17 = new ArrayQueue<class_18>(false);
        const var18 = new IndexedList<class_18>();
        let var19: ClientSocket | null = null;
        let var20: number;
        const var21 = new Packet(6);
        const var22 = new Packet(var13);
        const var23 = new Packet(var14);
        let var24 = 0;
        let var25: class_18 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_7688 = (): boolean => {
            return method_7690() >= var10;
        };
        method_7689 = (): boolean => {
            return method_7691() >= var11;
        };
        method_7690 = (): number => {
            return var15.method_155() + var16.getSize();
        };
        method_7691 = (): number => {
            return var17.method_155() + var18.getSize();
        };
        this.method_1269 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_210(Js5NetMessageType.field_1636);
            var21.method_213(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_210(Js5NetMessageType.field_1633);
            } else {
                var21.method_210(Js5NetMessageType.field_1634);
            }
            var19.write(var21.getData());
            var19.method_1205();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1 = var16.getFirst(); var1 !== undefined; var1 = var16.getNext()) {
                var16.remove();
                var1.method_1263();
                var15.method_1199(var1);
            }
            for (let var2 = var18.getFirst(); var2 !== undefined; var2 = var18.getNext()) {
                var18.remove();
                var2.method_1263();
                var17.method_1199(var2);
            }
        };
        this.method_1185 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_7688()) {
                    return false;
                } else {
                    const var1_2: class_18 = new (
                        class_18 as (new (arg0: {
                            field_1613: unknown;
                            field_1267: unknown;
                            field_1727: number;
                            field_1614: {};
                            method_1182: unknown;
                            field_1615: unknown;
                            priority: unknown;
                        }) => class_18) &
                            typeof class_18
                    )({
                        field_1613: arg0,
                        field_1267: arg1,
                        field_1727: arg2,
                        field_1614: arg3,
                        method_1182: arg4,
                        field_1615: arg5,
                        priority: arg6
                    });
                    var15.method_1199(var1_2);
                    return true;
                }
            } else if (method_7689()) {
                return false;
            } else {
                const var2_2: class_18 = new (
                    class_18 as (new (arg0: {
                        field_1613: unknown;
                        field_1267: unknown;
                        field_1727: number;
                        field_1614: boolean;
                        method_1182: unknown;
                        field_1615: unknown;
                        priority: unknown;
                    }) => class_18) &
                        typeof class_18
                )({
                    field_1613: arg0,
                    field_1267: arg1,
                    field_1727: arg2,
                    field_1614: arg3,
                    method_1182: arg4,
                    field_1615: arg5,
                    priority: arg6
                });
                var17.method_1199(var2_2);
                return true;
            }
        };
        this.method_1270 = method_7688;
        this.method_1271 = method_7689;
        this.method_1272 = method_7690;
        this.method_1273 = method_7691;
        this.method_1274 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_1275 = () => {
            var27 = 0;
        };
        this.method_1276 = () => {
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
                if (method_7690() === 0 && method_7691() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1 = var15.method_1200(); var1 != undefined; var1 = var15.method_1200()) {
                    method_7696(var1, Js5NetMessageType.field_1632);
                    var16.method_979(var1);
                }
                for (let var2 = var17.method_1200(); var2 != undefined; var2 = var17.method_1200()) {
                    method_7696(var2, Js5NetMessageType.field_1631);
                    var18.method_979(var2);
                }
                var19.method_1205();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_1197();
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
                                for (let var10 = var18.getFirst(); var10 !== undefined; var10 = var18.getNext()) {
                                    if (var10.method_1258() === var6 && var10.method_1252() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (let var11 = var16.getFirst(); var11 !== undefined; var11 = var16.getNext()) {
                                    if (var11.method_1258() === var6 && var11.method_1252() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('8 ' + var6 + '8 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_1261();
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
                            var25.method_1262(var15_2 + var16_2 + var25.method_1260());
                            var12_2 = var25.method_1261();
                            (var12_2 as { method_210: (arg0: number) => void }).method_210(var14_2);
                            (var12_2 as { method_214: (arg0: number) => void }).method_214(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_1260();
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
                            var25.method_1264();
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
        method_7696 = (arg0: class_18, arg1: number): void => {
            var21.setPos(0);
            var21.method_210((arg1 & 15) | ((arg0.method_1227() & 15) << 4));
            var21.method_210(arg0.method_1258() as number);
            var21.method_214(arg0.method_1252() as number);
            var19!.write(var21.getData());
        };
    }
}
