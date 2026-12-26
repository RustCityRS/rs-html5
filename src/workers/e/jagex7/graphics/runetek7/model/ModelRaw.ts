import { Packet } from '../../../bytepacking/Packet';
import { vec3 } from '../../../glMatrix/vec3';
import { HillChange } from './HillChange';

// 822 obf: e.ecm
export interface ModelRaw {
    // 822 obf: e.ecm._glj
    getVertexCount: () => number;

    // 822 obf: e.ecm._gll
    method_5900: (arg0: number) => number;

    // 822 obf: e.ecm._gln
    method_5901: (arg0: number) => number;

    // 822 obf: e.ecm._glp
    method_5902: (arg0: number) => number;

    // 822 obf: e.ecm._glq
    method_5903: (arg0: number) => number;

    // 822 obf: e.ecm._gls
    method_5904: (arg0: number) => boolean;

    // 822 obf: e.ecm._bhz
    method_5839: (arg0: number) => unknown;

    // 822 obf: e.ecm._glu
    method_5905: (arg0: number, arg1: unknown[]) => unknown[] | undefined;

    // 822 obf: e.ecm._glw
    getFaceCount: () => number;

    // 822 obf: e.ecm._glx
    method_5906: (arg0: number, arg1: number) => number;

    // 822 obf: e.ecm._glz
    method_5907: (arg0: number) => Float32Array;

    // 822 obf: e.ecm._gmb
    method_5908: (arg0: number) => { field_7688: number[]; textureVertexV: number[] } | undefined;

    // 822 obf: e.ecm._gmf
    hasFaceMaterials: () => boolean;

    // 822 obf: e.ecm._gmg
    getFaceMaterial: (arg0: number) => number | undefined;

    // 822 obf: e.ecm._gmk
    method_5909: (arg0?: unknown) => number[];

    // 822 obf: e.ecm._gmm
    method_5910: () => number;

    // 822 obf: e.ecm._gmo
    method_5911: (arg0?: unknown) => undefined;

    // 822 obf: e.ecm._gmp
    method_5912: (arg0?: unknown) => boolean;

    // 822 obf: e.ecm._gmq
    method_5913: (arg0?: unknown) => boolean;

    // 822 obf: e.ecm._gms
    method_5914: (arg0?: unknown) => number;

    // 822 obf: e.ecm._gmu
    method_5915: () => boolean;

    // 822 obf: e.ecm._bib
    method_5840: (arg0?: unknown) => undefined;

    // 822 obf: e.ecm._gmv
    method_5835: () => 0;

    // 822 obf: e.ecm._dmh
    method_5916: () => 0;
}

// 822 obf: e.ecm.a
const field_8318 = 1;
// 822 obf: e.ecm.b
const field_8319 = new Float32Array(3);

// 822 obf: e.ecm
export const ModelRaw = (arg0: {
    // 822 obf: e.data
    data?: Packet;
    // 822 obf: e._jvb
    serializedModel?: unknown;
    // 822 obf: e._bco
    field_7686?: {
        getVertexCount: () => number;
        getFaceCount: () => number;
        faceVertices: number[][];
        faceMaterials: number[];
        faceUVs: number[][];
        vertexCount: number;
        vertexPositions: unknown[][];
        vertexRGBAs: number[];
        vertexUVs: unknown[][][];
        vertexBoneIDs: unknown[];
    }[];
    // 822 obf: e._cpb
    field_7687?: {
        method_5896: () => { length: number };
        method_5897: () => number[];
        method_5898: () => { length: number };
        getRGBA: () => number;
        method_5899: () => number[] | undefined;
    };
}) => {
    let var1: { length: number };
    let var2: { length: number };

    let var3: typeof var2 | Packet | undefined;

    let var4: number = HillChange.field_7685;
    let var5 = 0;

    let var6: typeof var1 | undefined = undefined;

    let var7: number[] | undefined = undefined;

    let var8: Float32Array[] | undefined = undefined;
    let var9: unknown[] | undefined = undefined;

    let var10 = 0;

    var3 = undefined;

    let var11: number[][] | undefined = undefined;

    let var12: number[] | undefined = undefined;

    if (arg0.data !== undefined) {
        const var13 = arg0.data;
        const var14 = new Packet(undefined, var13.getData());
        const var15 = new Packet(undefined, var13.getData());
        const var16 = new Packet(undefined, var13.getData());
        const var17 = new Packet(undefined, var13.getData());
        const var18 = new Packet(undefined, var13.getData());
        const var19 = new Packet(undefined, var13.getData());
        const var20 = new Packet(undefined, var13.getData());
        const var21 = new Packet(undefined, var13.getData());
        var3 = new Packet(undefined, var13.getData());
        const var22 = new Packet(undefined, var13.getData());
        const var23 = new Packet(undefined, var13.getData());
        var6 = new Array<Float32Array>(0);
        var7 = new Array<number>(0);
        var8 = new Array<Float32Array>(0);
        var9 = new Array<unknown>(0);
        var3 = new Array<number[]>(0);
        var11 = new Array<number[]>(0);
        var12 = new Array<number>(0);
        var4 = var14.g1();
        if (var4 !== HillChange.field_7685) {
            throw new Error('1796 ' + var4);
        }
        const var24 = var14.g1();
        if (var24 > field_8318) {
            throw new Error('1797 ' + var24);
        }
        const var25 = var14.g3();
        const var26 = var14.g3();
        const var27 = var14.g3();
        const var28 = var14.g3();
        const var29 = var14.g3();
        const var30 = var14.g3();
        const var31 = var14.g3();
        const var32 = var14.g3();
        const var33 = var14.g3();
        const var34 = var14.g3();
        const var35 = var14.g1();
        for (let var36 = 0; var36 < var35; var36++) {
            const var37 = var14.g2();
            const var38 = var14.g2();
            const var39 = var14.g2s();
            var15.setPos(var25 + var14.gSmart2or4null());
            var16.setPos(var26 + var14.gSmart2or4null());
            var17.setPos(var27 + var14.gSmart2or4null());
            var18.setPos(var28 + var14.gSmart2or4null());
            var19.setPos(var29 + var14.gSmart2or4null());
            var21.setPos(var30 + var14.gSmart2or4null());
            var20.setPos(var31 + var14.gSmart2or4null());
            (var3 as { length: number } & { setPos: (arg0: number) => void }).setPos(var32 + var14.gSmart2or4null());
            var22.setPos(var33 + var14.gSmart2or4null());
            var23.setPos(var34 + var14.gSmart2or4null());
            const var40 = new Float32Array(3);
            let var41 = 0;
            const var42 = new Array<Float32Array>(var37);
            const var43 = new Array<number>(var37);
            const var44 = new Array<Float32Array[]>(var37);
            const var45 = new Array<number>(var37);
            for (let var46 = 0; var46 < var37; var46++) {
                const var47 = var15.g1();
                let var48 = 0;
                if ((var47 & 1) === 1) {
                    var48 = var16.gSmart1or2s();
                }
                let var49 = 0;
                if ((var47 & 2) === 2) {
                    var49 = var17.gSmart1or2s();
                }
                let var50 = 0;
                if ((var47 & 4) === 4) {
                    var50 = var18.gSmart1or2s();
                }
                let var51 = 0;
                if ((var47 & 8) === 8) {
                    var51 = var19.g4s();
                }
                var40[0] += var48;
                var40[1] += var49;
                var40[2] += var50;
                var41 += var51;
                var42[var46] = new Float32Array([var40[0], var40[1], var40[2]]);
                var43[var46] = var41;
                const var52 = var20.g1();
                var44[var46] = new Array<Float32Array>(var52);
                for (let var53: number | Float32Array = 0; var53 < var52; var53++) {
                    const var54 = 1 - var21.g2s() / (32767 / 8);
                    const var55 = 1 - var21.g2s() / (32767 / 8);
                    var44[var46][var53] = new Float32Array([var54, var55]);
                }
                var45[var46] = -1;
            }
            var6 = (var6 as typeof var6 & { concat: (arg0: Float32Array<ArrayBufferLike>[]) => { length: number } | undefined }).concat(
                var42
            );
            var7 = var7.concat(var43);
            var8 = (var8.concat as ((arg0: typeof var44) => Float32Array<ArrayBufferLike>[]) & typeof var8.concat)(var44);
            var9 = var9.concat(var45);
            const var56 = new Array<number[]>(var38);
            const var57 = new Array<number[]>(var38);
            const var58 = new Array<number>(var38);
            let var59 = 0;
            let var60 = 0;
            let var61 = 0;
            let var62 = 0;
            let var63 = 0;
            let var64 = 0;
            let var65 = 0;
            for (let var66 = 0; var66 < var38; var66++) {
                const var67 = var22.g1();
                if (var67 === 1) {
                    var59 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var59;
                    var62 = var23.g1();
                    var60 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var60;
                    var63 = var23.g1();
                    var61 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var61;
                    var64 = var23.g1();
                } else if (var67 === 2) {
                    var60 = var61;
                    var61 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var61;
                    var63 = var64;
                    var64 = var23.g1();
                } else if (var67 === 3) {
                    var59 = var61;
                    var61 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var61;
                    var62 = var64;
                    var64 = var23.g1();
                } else if (var67 === 4) {
                    let var68 = var59;
                    var59 = var60;
                    var60 = var68;
                    var61 = (var3 as { length: number } & { gSmart1or2s: () => number }).gSmart1or2s() + var65;
                    var65 = var61;
                    var68 = var62;
                    var62 = var63;
                    var63 = var68;
                    var64 = var23.g1();
                }

                var56[var66] = [var59 + var5, var60 + var5, var61 + var5];
                var58[var66] = var39;
                var57[var66] = [var62, var63, var64];
                for (let var69 = 0; var69 < 3; var69++) {
                    const var70 = var56[var66][var69];
                    const var71 = var57[var66][var69];
                    const var72: number | Float32Array = var8[var70][var71];
                }
            }
            var3 = (var3 as typeof var3 & { concat: (arg0: number[][]) => Packet | undefined }).concat(var56);
            var12 = var12.concat(var58);
            var11 = var11.concat(var57);
            var5 += var37;
            var10 += var38;
        }
    } else if (arg0.serializedModel !== undefined) {
    } else if (arg0.field_7686 !== undefined) {
        for (let var73 = 0; var73 < arg0.field_7686.length; var73++) {
            const var74: {
                // 822 obf: e._glj
                getVertexCount: () => number;

                // 822 obf: e._glw
                getFaceCount: () => number;
                // 822 obf: e.faceVertices
                faceVertices: number[][];
                // 822 obf: e._jit
                faceMaterials: number[];
                // 822 obf: e._jja
                faceUVs: number[][];
                // 822 obf: e._jht
                vertexCount: number;
                // 822 obf: e.vertexPositions
                vertexPositions: unknown[][];
                // 822 obf: e.vertexRGBAs
                vertexRGBAs: number[];
                // 822 obf: e.vertexUVs
                vertexUVs: unknown[][][];
                // 822 obf: e.vertexBoneIDs
                vertexBoneIDs: unknown[];
            } = arg0.field_7686[var73];
            var5 += var74.getVertexCount();
            var10 += var74.getFaceCount();
        }
        var6 = new Array<Float32Array>(var5);
        var7 = new Array<number>(var5);
        var8 = new Array<Float32Array>(var5);
        var9 = new Array<unknown>(var5);
        var3 = new Array<number[]>(var10);
        var11 = new Array<number[]>(var10);
        var12 = new Array<number>(var10);
        let var75 = 0;
        let var76 = 0;
        for (let var77 = 0; var77 < arg0.field_7686.length; var77++) {
            const var78: {
                // 822 obf: e._glj
                getVertexCount: () => number;

                // 822 obf: e._glw
                getFaceCount: () => number;
                // 822 obf: e.faceVertices
                faceVertices: number[][];
                // 822 obf: e._jit
                faceMaterials: number[];
                // 822 obf: e._jja
                faceUVs: number[][];
                // 822 obf: e._jht
                vertexCount: number;
                // 822 obf: e.vertexPositions
                vertexPositions: unknown[][];
                // 822 obf: e.vertexRGBAs
                vertexRGBAs: number[];
                // 822 obf: e.vertexUVs
                vertexUVs: unknown[][][];
                // 822 obf: e.vertexBoneIDs
                vertexBoneIDs: unknown[];
            } = arg0.field_7686[var77];
            for (let var79 = 0; var79 < var78.getFaceCount(); var79++) {
                (var3 as typeof var3 & number[][])[var76] = [
                    var78.faceVertices[var79][0] + var75,
                    var78.faceVertices[var79][1] + var75,
                    var78.faceVertices[var79][2] + var75
                ];
                var12[var76] = var78.faceMaterials[var79];
                var11[var76] = [var78.faceUVs[var79][0], var78.faceUVs[var79][1], var78.faceUVs[var79][2]];
                var76++;
            }
            for (let var80 = 0; var80 < var78.vertexCount; var80++) {
                (var6 as typeof var6 & Float32Array<ArrayBuffer>[])[var75] = new (
                    Float32Array as (new (arg0: unknown[]) => Float32Array<ArrayBuffer>) & typeof Float32Array
                )([var78.vertexPositions[var80][0], var78.vertexPositions[var80][1], var78.vertexPositions[var80][2]]);
                var7[var75] = var78.vertexRGBAs[var80];
                (var8[var75] as Float32Array<ArrayBufferLike> | (number | Float32Array<ArrayBufferLike>)[]) = new Array<
                    Float32Array | number
                >(var78.vertexUVs.length);
                for (let var81: number | Float32Array = 0; var81 < var78.vertexUVs[var80].length; var81++) {
                    (var8[var75][var81] as number | Float32Array<ArrayBuffer>) = new (
                        Float32Array as (new (arg0: unknown[]) => Float32Array<ArrayBuffer>) & typeof Float32Array
                    )([var78.vertexUVs[var80][var81][0], var78.vertexUVs[var80][var81][1]]);
                }
                var9[var75] = var78.vertexBoneIDs[var80];
                var75++;
            }
        }
    } else if (arg0.field_7687 !== undefined) {
        var1 = arg0.field_7687.method_5896();
        const var82 = arg0.field_7687.method_5897();
        var2 = arg0.field_7687.method_5898();
        const var83 = arg0.field_7687.getRGBA();
        const var84 = arg0.field_7687.method_5899();
        const var85 = new Float32Array([0, 0]);
        const var86 = [0, 0, 0];
        var5 = var1.length;
        var6 = var1;
        var9 = var82;
        var7 = new Array<number>(var5);
        var8 = new Array<Float32Array>(var5);
        for (let var87 = 0; var87 < var5; var87++) {
            if (var84 !== undefined) {
                var7[var87] = var84[var87];
            } else {
                var7[var87] = var83;
            }
            var8[var87] = var85;
        }
        var10 = var2.length;
        var3 = var2;
        var11 = new Array<number[]>(var10);
        var12 = new Array<number>(var10);
        for (let var88 = 0; var88 < var10; var88++) {
            var11[var88] = var86;
            var12[var88] = -1;
        }
    } else {
        throw new Error('1798 ');
    }

    const var89: ModelRaw = {
        // 822 obf: e.ecm._glj
        getVertexCount(): number {
            return var5;
        },

        // 822 obf: e.ecm._gll
        method_5900(arg0: number): number {
            return (var6 as { length: number } & number[][])[arg0][0];
        },

        // 822 obf: e.ecm._gln
        method_5901(arg0: number): number {
            return (var6 as { length: number } & number[][])[arg0][1];
        },

        // 822 obf: e.ecm._glp
        method_5902(arg0: number): number {
            return (var6 as { length: number } & number[][])[arg0][2];
        },

        // 822 obf: e.ecm._glq
        method_5903(arg0: number) {
            if (var7 === undefined) {
                return 0;
            } else {
                return var7[arg0];
            }
        },

        // 822 obf: e.ecm._gls
        method_5904(arg0: number): boolean {
            if (var7 === undefined) {
                return false;
            }
            if ((var7[(var3 as typeof var3 & number[][])[arg0][0]] & 255) !== 255) {
                return true;
            }
            if ((var7[(var3 as typeof var3 & number[][])[arg0][1]] & 255) !== 255) {
                return true;
            }
            if ((var7[(var3 as typeof var3 & number[][])[arg0][2]] & 255) !== 255) {
                return true;
            }
            return false;
        },

        // 822 obf: e.ecm._bhz
        method_5839(arg0: number) {
            return var9?.[arg0];
        },

        // 822 obf: e.ecm._glu
        method_5905(arg0: number, arg1: unknown[]) {
            if (var9 === undefined) {
                return undefined;
            } else {
                arg1[0] = var9[(var3 as typeof var3 & number[][])[arg0][0]];
                arg1[1] = var9[(var3 as typeof var3 & number[][])[arg0][1]];
                arg1[2] = var9[(var3 as typeof var3 & number[][])[arg0][2]];
                return arg1;
            }
        },

        // 822 obf: e.ecm._glw
        getFaceCount(): number {
            return var10;
        },

        // 822 obf: e.ecm._glx
        method_5906(arg0: number, arg1: number): number {
            return (var3 as typeof var3 & number[][])[arg0][arg1];
        },

        // 822 obf: e.ecm._glz
        method_5907(arg0: number) {
            const var1 = (var3 as typeof var3 & unknown[][])[arg0][0];
            const var2 = (var3 as typeof var3 & unknown[][])[arg0][1];
            const var3_2 = (var3 as typeof var3 & unknown[][])[arg0][2];
            const var4 = (var6 as { length: number } & unknown[][])[var1 as number][0];
            const var5 = (var6 as { length: number } & unknown[][])[var1 as number][1];
            const var6_2 = (var6 as { length: number } & unknown[][])[var1 as number][2];
            field_8319[0] = (var4 as number) - (var6 as { length: number } & number[][])[var2 as number][0];
            field_8319[1] = (var5 as number) - (var6 as { length: number } & number[][])[var2 as number][1];
            field_8319[2] = (var6_2 as number) - (var6 as { length: number } & number[][])[var2 as number][2];
            field_8319[0] = (var4 as number) - (var6 as { length: number } & number[][])[var3_2 as number][0];
            field_8319[1] = (var5 as number) - (var6 as { length: number } & number[][])[var3_2 as number][1];
            field_8319[2] = (var6_2 as number) - (var6 as { length: number } & number[][])[var3_2 as number][2];
            const var7 = field_8319;
            vec3.cross(var7, field_8319);
            vec3.normalize(var7);
            return var7;
        },

        // 822 obf: e.ecm._gmb
        method_5908(arg0: number) {
            if (var11 === undefined) {
                return undefined;
            } else {
                return {
                    field_7688: [
                        (var8![(var3 as typeof var3 & number[][])[arg0][0]][var11[arg0][0]] as number & number[])[0],
                        (var8![(var3 as typeof var3 & number[][])[arg0][1]][var11[arg0][1]] as number & number[])[0],
                        (var8![(var3 as typeof var3 & number[][])[arg0][2]][var11[arg0][2]] as number & number[])[0]
                    ],
                    textureVertexV: [
                        (var8![(var3 as typeof var3 & number[][])[arg0][0]][var11[arg0][0]] as number & number[])[1],
                        (var8![(var3 as typeof var3 & number[][])[arg0][1]][var11[arg0][1]] as number & number[])[1],
                        (var8![(var3 as typeof var3 & number[][])[arg0][2]][var11[arg0][2]] as number & number[])[1]
                    ]
                };
            }
        },

        // 822 obf: e.ecm._gmf
        hasFaceMaterials(): boolean {
            return var12 !== undefined;
        },

        // 822 obf: e.ecm._gmg
        getFaceMaterial(arg0: number) {
            return var12?.[arg0];
        },

        // 822 obf: e.ecm._gmk
        method_5909(arg0?: unknown) {
            let var1 = 0;
            const var2: Record<number, number> = {};
            const var3 = new Array<number>(0);
            if (var12 !== undefined) {
                for (let var4 = 0; var4 < var10; var4++) {
                    const var5 = var12[var4];
                    if (var5 !== -1) {
                        if (var2[var5] === undefined) {
                            var3[var1++] = var5;
                            var2[var5] = 1;
                        }
                    }
                }
            }
            return var3;
        },

        // 822 obf: e.ecm._gmm
        method_5910(): number {
            return HillChange.field_7685;
        },

        // 822 obf: e.ecm._gmo
        method_5911(arg0?: unknown) {
            return undefined;
        },

        // 822 obf: e.ecm._gmp
        method_5912(arg0?: unknown): boolean {
            return false;
        },

        // 822 obf: e.ecm._gmq
        method_5913(arg0?: unknown): boolean {
            return false;
        },

        // 822 obf: e.ecm._gms
        method_5914(arg0?: unknown): number {
            return 0;
        },

        // 822 obf: e.ecm._gmu
        method_5915(): boolean {
            return false;
        },

        // 822 obf: e.ecm._bib
        method_5840(arg0?: unknown) {
            return undefined;
        },

        // 822 obf: e.ecm._gmv
        method_5835(): 0 {
            return 0;
        },

        // 822 obf: e.ecm._dmh
        method_5916(): 0 {
            return 0;
        }
    };
    return var89;
};
