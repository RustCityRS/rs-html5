import type { Int64Parts } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from '../scene/entities/PlayerEntity';

// 855 obf: bootstrap.bnf
export interface UserDetails {
    // 855 obf: bootstrap.bnf._inq
    method_1152: () => number;

    // 855 obf: bootstrap.bnf._ins
    method_3090: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._inw
    method_2511: () => number;

    // 855 obf: bootstrap.bnf._iny
    method_3091: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ioa
    method_2510: () => boolean;

    // 855 obf: bootstrap.bnf._ioc
    method_2490: () => boolean;

    // 855 obf: bootstrap.bnf._ioe
    method_3092: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._iof
    method_2503: () => number;

    // 855 obf: bootstrap.bnf._ioh
    method_3093: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ioj
    method_2502: () => boolean;

    // 855 obf: bootstrap.bnf._iok
    method_3094: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._iom
    method_2491: () => boolean;

    // 855 obf: bootstrap.bnf._ion
    method_3095: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._ioq
    method_3096: () => boolean;

    // 855 obf: bootstrap.bnf._ior
    method_3097: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._ios
    method_2495: () => number;

    // 855 obf: bootstrap.bnf._iot
    method_3098: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iou
    method_2496: () => number;

    // 855 obf: bootstrap.bnf._iow
    method_3099: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iox
    method_2499: () => number;

    // 855 obf: bootstrap.bnf._ioy
    method_3100: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ioz
    method_2489: () => boolean;

    // 855 obf: bootstrap.bnf._ipa
    method_3101: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._ipb
    method_2494: () => boolean;

    // 855 obf: bootstrap.bnf._ipd
    method_3102: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._ipf
    method_2492: () => number;

    // 855 obf: bootstrap.bnf._ipg
    method_3103: (arg0: Int64Parts) => void;

    // 855 obf: bootstrap.bnf._ipi
    method_2500: () => number;

    // 855 obf: bootstrap.bnf._ipj
    method_3104: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ipl
    method_2501: () => number;

    // 855 obf: bootstrap.bnf._ipn
    method_3105: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ipo
    method_2506: () => void;

    // 855 obf: bootstrap.bnf._ipp
    method_3106: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ipq
    method_2507: () => number;

    // 855 obf: bootstrap.bnf._ips
    method_3107: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ipt
    method_1153: () => number;

    // 855 obf: bootstrap.bnf._ipu
    method_3108: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._ipw
    method_3109: () => void;

    // 855 obf: bootstrap.bnf._ipx
    method_3110: () => void;

    // 855 obf: bootstrap.bnf._ipy
    method_1150: () => unknown;

    // 855 obf: bootstrap.bnf._iqa
    method_2497: () => number;

    // 855 obf: bootstrap.bnf._iqb
    method_3111: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqc
    method_3112: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqe
    method_2498: () => number;

    // 855 obf: bootstrap.bnf._ffa
    getDisplayName: () => string;

    // 855 obf: bootstrap.bnf._ffb
    method_2987: (arg0: string) => void;

    // 855 obf: bootstrap.bnf._iqg
    method_2505: () => number;

    // 855 obf: bootstrap.bnf._iqh
    method_3113: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqi
    method_2504: () => number;

    // 855 obf: bootstrap.bnf._iqk
    method_3114: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqm
    method_2509: () => number;

    // 855 obf: bootstrap.bnf._iqn
    method_3115: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqo
    method_2493: () => number;

    // 855 obf: bootstrap.bnf._iqp
    method_3116: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqq
    method_3088: () => number;

    // 855 obf: bootstrap.bnf._iqr
    method_3117: (arg0: number) => void;

    // 855 obf: bootstrap.bnf._iqt
    method_3051: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._iqv
    method_3050: () => boolean;

    // 855 obf: bootstrap.bnf._iqw
    method_3118: (arg0: boolean) => void;

    // 855 obf: bootstrap.bnf._iqx
    method_1322: () => boolean;
}

// 855 obf: bootstrap.bnf
export const UserDetails = (arg0: {
    // 855 obf: bootstrap._hn
    field_3189: { field_1583: { method_1150: (arg0: number) => unknown }; field_3328: { method_2987: (arg0: string) => void } };
}) => {
    let var1: {
        // 855 obf: bootstrap._cmw
        field_1583: { method_1150: (arg0: number) => unknown };
        // 855 obf: bootstrap._cpb
        field_3328: { method_2987: (arg0: string) => void };
    };
    let var2 = -1;

    let var3 = -1;

    let var4 = false;

    let var5 = -1;

    let var6 = false;

    let var7 = false;

    let var8 = false;

    let var9 = -1;

    let var10 = -1;

    let var11 = -1;

    let var12 = false;

    let var13 = false;

    let var14: Int64Parts | undefined = undefined;

    let var15 = -1;

    let var16 = -1;

    let var17 = -1;

    let var18 = -1;

    let var19 = -1;

    let var20: PlayerEntity | undefined;

    let var21 = -1;

    let var22 = -1;

    let var23 = '';

    let var24 = -1;

    let var25 = 0;

    let var26 = -1;

    let var27 = -1;

    let var28 = -1;

    if (arg0.field_3189 !== undefined) {
        var1 = arg0.field_3189;
    } else {
        throw new Error('1078 ');
    }
    let var29 = false;

    let var30 = true;

    const var31: UserDetails = {
        // 855 obf: bootstrap.bnf._inq
        method_1152(): number {
            return var2;
        },

        // 855 obf: bootstrap.bnf._ins
        method_3090(arg0: number): void {
            var2 = arg0;
        },

        // 855 obf: bootstrap.bnf._inw
        method_2511(): number {
            return var3;
        },

        // 855 obf: bootstrap.bnf._iny
        method_3091(arg0: number): void {
            var3 = arg0;
        },

        // 855 obf: bootstrap.bnf._ioa
        method_2510(): boolean {
            return var3 >= 5 && var3 <= 9;
        },

        // 855 obf: bootstrap.bnf._ioc
        method_2490(): boolean {
            return var4;
        },

        // 855 obf: bootstrap.bnf._ioe
        method_3092(arg0: boolean): void {
            var4 = arg0;
        },

        // 855 obf: bootstrap.bnf._iof
        method_2503(): number {
            return var5;
        },

        // 855 obf: bootstrap.bnf._ioh
        method_3093(arg0: number): void {
            var5 = arg0;
        },

        // 855 obf: bootstrap.bnf._ioj
        method_2502(): boolean {
            return var6;
        },

        // 855 obf: bootstrap.bnf._iok
        method_3094(arg0: boolean): void {
            var6 = arg0;
        },

        // 855 obf: bootstrap.bnf._iom
        method_2491(): boolean {
            return var7;
        },

        // 855 obf: bootstrap.bnf._ion
        method_3095(arg0: boolean): void {
            var7 = arg0;
        },

        // 855 obf: bootstrap.bnf._ioq
        method_3096(): boolean {
            return var8;
        },

        // 855 obf: bootstrap.bnf._ior
        method_3097(arg0: boolean): void {
            var8 = arg0;
        },

        // 855 obf: bootstrap.bnf._ios
        method_2495(): number {
            return var9;
        },

        // 855 obf: bootstrap.bnf._iot
        method_3098(arg0: number): void {
            var9 = arg0;
        },

        // 855 obf: bootstrap.bnf._iou
        method_2496(): number {
            return var10;
        },

        // 855 obf: bootstrap.bnf._iow
        method_3099(arg0: number): void {
            var10 = arg0;
        },

        // 855 obf: bootstrap.bnf._iox
        method_2499(): number {
            return var11;
        },

        // 855 obf: bootstrap.bnf._ioy
        method_3100(arg0: number): void {
            var11 = arg0;
        },

        // 855 obf: bootstrap.bnf._ioz
        method_2489(): boolean {
            return var12;
        },

        // 855 obf: bootstrap.bnf._ipa
        method_3101(arg0: boolean): void {
            var12 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipb
        method_2494(): boolean {
            return var13;
        },

        // 855 obf: bootstrap.bnf._ipd
        method_3102(arg0: boolean): void {
            var13 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipf
        method_2492() {
            if (var14 === undefined) {
                return 0;
            } else {
                return var14.low + var14.high * Math.pow(2, 32);
            }
        },

        // 855 obf: bootstrap.bnf._ipg
        method_3103(arg0: Int64Parts): void {
            var14 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipi
        method_2500(): number {
            return var15;
        },

        // 855 obf: bootstrap.bnf._ipj
        method_3104(arg0: number): void {
            var15 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipl
        method_2501(): number {
            return var16;
        },

        // 855 obf: bootstrap.bnf._ipn
        method_3105(arg0: number): void {
            var16 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipo
        method_2506(): void {
            var17;
        },

        // 855 obf: bootstrap.bnf._ipp
        method_3106(arg0: number): void {
            var17 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipq
        method_2507(): number {
            return var18;
        },

        // 855 obf: bootstrap.bnf._ips
        method_3107(arg0: number): void {
            var18 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipt
        method_1153(): number {
            return var19;
        },

        // 855 obf: bootstrap.bnf._ipu
        method_3108(arg0: number): void {
            var19 = arg0;
        },

        // 855 obf: bootstrap.bnf._ipw
        method_3109(): void {
            {
                var20 = new (
                    PlayerEntity as (new (arg0: {
                        node: GraphNode;
                        parent: null;
                        world: null;
                        level: number;
                        field_3189: {
                            // 855 obf: bootstrap._cmw
                            field_1583: { method_1150: (arg0: number) => unknown };
                            // 855 obf: bootstrap._cpb
                            field_3328: { method_2987: (arg0: string) => void };
                        };
                        slotID: number;
                    }) => PlayerEntity) &
                        typeof PlayerEntity
                )({
                    node: new GraphNode(),
                    parent: null,
                    world: null,
                    level: 0,
                    field_3189: var1,
                    slotID: var19
                });
            }
        },

        // 855 obf: bootstrap.bnf._ipx
        method_3110(): void {
            var20 = undefined;
        },

        // 855 obf: bootstrap.bnf._ipy
        method_1150() {
            return var20 ?? var1.field_1583.method_1150(var19);
        },

        // 855 obf: bootstrap.bnf._iqa
        method_2497(): number {
            return var21;
        },

        // 855 obf: bootstrap.bnf._iqb
        method_3111(arg0: number): void {
            var21 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqc
        method_3112(arg0: number): void {
            var22 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqe
        method_2498(): number {
            return var22;
        },

        // 855 obf: bootstrap.bnf._ffa
        getDisplayName(): string {
            const var1_2 = var1.field_1583.method_1150(var19);
            if (var1_2 !== undefined) {
                return (var1_2 as typeof var1_2 & { method_1166: () => string }).method_1166();
            }
            return var23;
        },

        // 855 obf: bootstrap.bnf._ffb
        method_2987(arg0: string): void {
            var23 = arg0;
            var1.field_3328.method_2987(var23);
        },

        // 855 obf: bootstrap.bnf._iqg
        method_2505(): number {
            return var24;
        },

        // 855 obf: bootstrap.bnf._iqh
        method_3113(arg0: number): void {
            var24 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqi
        method_2504(): number {
            return var25;
        },

        // 855 obf: bootstrap.bnf._iqk
        method_3114(arg0: number): void {
            var25 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqm
        method_2509(): number {
            return var26;
        },

        // 855 obf: bootstrap.bnf._iqn
        method_3115(arg0: number): void {
            var26 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqo
        method_2493(): number {
            return var27;
        },

        // 855 obf: bootstrap.bnf._iqp
        method_3116(arg0: number): void {
            var27 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqq
        method_3088(): number {
            return var28;
        },

        // 855 obf: bootstrap.bnf._iqr
        method_3117(arg0: number): void {
            var28 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqt
        method_3051(arg0: boolean): void {
            var29 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqv
        method_3050(): boolean {
            return var29;
        },

        // 855 obf: bootstrap.bnf._iqw
        method_3118(arg0: boolean): void {
            var30 = arg0;
        },

        // 855 obf: bootstrap.bnf._iqx
        method_1322(): boolean {
            return var30;
        }
    };
    return var31;
};
