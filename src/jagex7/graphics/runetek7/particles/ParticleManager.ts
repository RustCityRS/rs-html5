import type { ParticleSystem } from './ParticleSystem';
import type { class_35 } from '../../../unidentified/class_35';
import type { class_36 } from '../../../unidentified/class_36';
import { IndexedList } from '../../../datastructure/IndexedList';
import { class_173 } from '../../../unidentified/class_173';
import { ParticleRawLoader } from '../../runetek5/ParticleRawLoader';
import { MaterialManager } from '../materials/MaterialManager';
import { Particle } from './Particle';
import { ParticleConstants } from './ParticleConstants';
import { ParticleEmitterTemplate } from './ParticleEmitterTemplate';

// Candidate method: _bg = init
// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.fk.f
let field_4850: number;

// 783 obf: bootstrap.fk.m
let field_4851: unknown;
// 783 obf: bootstrap.fk.s
let field_4852: unknown;
// 783 obf: bootstrap.fk.r
let field_4853: unknown;
// 783 obf: bootstrap.fk.q
let field_4854: unknown;
// 783 obf: bootstrap.fk.t
let field_4855: typeof ParticleRawLoader | null;

// 783 obf: bootstrap.fk.n
// 783 obf: bootstrap.fk
export class ParticleManager {
    // 783 obf: bootstrap.fk.e
    static #field_4856: number;

    // 783 obf: bootstrap.fk.d
    static #field_4857: ParticleEmitterTemplate[] | null = null;

    // 783 obf: bootstrap.fk.c
    static #field_4858: number;

    // 783 obf: bootstrap.fk.b
    static #field_4859: { serialize: () => unknown }[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.fk._inm
    static method_1191(): number {
        return field_4850;
    }

    // 783 obf: bootstrap.fk._llk
    static readonly field_1392: number = 4096;

    // 783 obf: bootstrap.fk._llm
    static method_1265(): number {
        return field_4867;
    }

    // 783 obf: bootstrap.fk._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._cpf
        field_1388: unknown;
        // 783 obf: bootstrap._cpg
        field_1389: number;
        // 783 obf: bootstrap._cph
        field_1390: number;
        // 783 obf: bootstrap._lln
        field_1391: number;
        // 783 obf: bootstrap._llp
        emitterCount: number;
        // 783 obf: bootstrap._llq
        emitterTemplates: unknown;
        // 783 obf: bootstrap._llr
        effectorCount: number;
        // 783 obf: bootstrap._lls
        effectorTemplates: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4851 = arg0.js5ResourceProvider;
            field_4852 = arg0.field_1388;
            field_4853 = arg0.field_1389;
            field_4854 = arg0.field_1390;
            field_4855 = ParticleRawLoader;
            (
                field_4855.method_1 as ((
                    arg0: typeof field_4851,
                    arg1: typeof field_4852,
                    arg2: typeof field_4853,
                    arg3: typeof field_4854
                ) => void) &
                    typeof field_4855.method_1
            )(field_4851, field_4852, field_4853, field_4854);
        } else {
            field_4850 = arg0.field_1391;
            ParticleManager.#field_4856 = arg0.emitterCount;
            ParticleManager.#field_4857 = arg0.emitterTemplates as ParticleEmitterTemplate[] | null;
            for (let var1 = 0; var1 < ParticleManager.#field_4856; var1++) {
                if (ParticleManager.#field_4857![var1] !== undefined) {
                    ParticleManager.#field_4857![var1] = new (
                        ParticleEmitterTemplate as (new (arg0: { serializedModel: ParticleEmitterTemplate }) => ParticleEmitterTemplate) &
                            typeof ParticleEmitterTemplate
                    )({ serializedModel: ParticleManager.#field_4857![var1] });
                }
            }
            ParticleManager.#field_4858 = arg0.effectorCount;
            ParticleManager.#field_4859 = arg0.effectorTemplates as { serialize: () => unknown }[] | null;
            for (let var2 = 0; var2 < ParticleManager.#field_4858; var2++) {
                if (ParticleManager.#field_4859![var2] !== undefined) {
                    ParticleManager.#field_4859![var2] = (
                        class_173 as ((arg0: { serializedModel: { serialize: () => unknown } }) => class_173) & typeof class_173
                    )({ serializedModel: ParticleManager.#field_4859![var2] });
                }
            }
        }
    }

    // 783 obf: bootstrap.fk._bcp
    static serialize(): {
        field_1391: number;
        emitterCount: number;
        emitterTemplates: unknown[];
        effectorCount: number;
        effectorTemplates: unknown[];
    } {
        const var1 = new Array<unknown>(ParticleManager.#field_4856);
        const var2 = new Array<unknown>(ParticleManager.#field_4858);
        for (let var3 = 0; var3 < ParticleManager.#field_4856; var3++) {
            if (ParticleManager.#field_4857![var3] !== undefined) {
                var1[var3] = ParticleManager.#field_4857![var3].serialize();
            }
        }
        for (let var4 = 0; var4 < ParticleManager.#field_4858; var4++) {
            if (ParticleManager.#field_4859![var4] !== undefined) {
                var2[var4] = ParticleManager.#field_4859![var4].serialize();
            }
        }
        return {
            field_1391: field_4850,
            emitterCount: ParticleManager.#field_4856,
            emitterTemplates: var1,
            effectorCount: ParticleManager.#field_4858,
            effectorTemplates: var2
        };
    }

    // 783 obf: bootstrap.fk._llt
    static method_1266(): boolean {
        return ParticleManager.#field_4857 !== null && ParticleManager.#field_4859 !== null;
    }

    // 783 obf: bootstrap.fk._llu
    static method_1231(arg0: number): ParticleEmitterTemplate {
        if (ParticleManager.#field_4857 === null) {
            throw new Error('1357 ');
        }
        return ParticleManager.#field_4857[arg0];
    }

    // 783 obf: bootstrap.fk._llw
    static method_1267(arg0: number): { serialize: () => unknown } {
        if (ParticleManager.#field_4859 === null) {
            throw new Error('1358 ');
        }
        return ParticleManager.#field_4859[arg0];
    }

    // 783 obf: bootstrap.fk._llx
    static method_1268(arg0: ParticleSystem): void {
        field_4864.method_384(arg0);
    }

    // 783 obf: bootstrap.fk._lly
    static method_1269(arg0: unknown): void {
        field_4864.method_385(arg0);
    }

    // 783 obf: bootstrap.fk._lma
    static method_1270(arg0: number): Particle {
        return field_4863[arg0];
    }

    // 783 obf: bootstrap.fk._lmc
    static method_1271(): Particle | undefined {
        if (field_4867 > 0) {
            const var1 = field_4866[--field_4867];
            return field_4863[var1];
        } else {
            if (field_4862 === field_4861) {
                return undefined;
            }
            const var2 = field_4862++;
            const var3 = (field_4863[var2] = new Particle(var2));
            return var3;
        }
    }

    // 783 obf: bootstrap.fk._lmd
    static method_1272(arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }): void {
        field_4866[field_4867++] = arg0.getID();
    }

    // 783 obf: bootstrap.fk._rq
    static method_698(): void {
        field_4865 = 0;
        field_4850 = 0;
        for (let var1 = field_4864.method_386(); var1 !== undefined; var1 = field_4864.method_387()) {
            var1.method_698();
            field_4865 += var1.method_1273();
            field_4850 += var1.method_1191();
        }
        if (ParticleManager.#field_4857 === null) {
            const var2 = field_4855!.method_46() && MaterialManager.method_900();
            if (var2) {
                ParticleManager.#field_4856 = field_4855!.method_1192();
                field_4850 = field_4855!.method_1191();
                const var3 = field_4855!.method_1193();
                ParticleManager.#field_4857 = new Array<ParticleEmitterTemplate>(ParticleManager.#field_4856);
                for (let var4 = 0; var4 < ParticleManager.#field_4856; var4++) {
                    const var5 = var3![var4];
                    if (var5 !== undefined) {
                        const var6 = var5.method_1172();
                        let var7 = ((var6 << 8) & 0xffffff00) | ((var6 >> 24) & 255);
                        const var8 = var5.method_1173();
                        let var9 = ((var8 << 8) & 0xffffff00) | ((var8 >> 24) & 255);
                        if ((var7 & 255) === 0 && (var9 & 255) === 0) {
                            var7 |= 255;
                            var9 |= 255;
                        }
                        const var10 = var5.method_1175();
                        let var11: number | undefined = undefined;
                        if (var10 !== undefined) {
                            if (var6 !== var8 || var6 !== var10) {
                                var11 = ((var10 << 8) & 0xffffff00) | ((var10 >> 24) & 255);
                            }
                        }
                        const var12 = (var5.method_1180() * 50) / 64;
                        const var13 = (var5.method_1181() * 50) / 64;
                        const var14 = var5.method_1178();
                        const var15 = var5.method_1179();
                        const var16 = var5.method_1168() * 4;
                        const var17 = var5.method_1169() * 4;
                        let var18 = var5.method_1170();
                        if (var18 !== undefined) {
                            var18 *= 4;
                            if (var16 === var17 && var16 === var18) {
                                var18 = undefined;
                            }
                        }
                        const var19 = (var5.method_1162() * 4 * 50) / 1048576;
                        const var20 = (var5.method_1163() * 4 * 50) / 1048576;
                        let var21 = var5.method_1166();
                        if (var21 !== undefined) {
                            var21 = (var21 * 4 * 50) / 1048576;
                            if (var19 === var20 && var19 === var21) {
                                var21 = undefined;
                            }
                        }
                        let var22 = var5.method_1165();
                        if (var22 !== undefined) {
                            var22 = (var22 * 4 * 2) / 204800;
                            if (var5.method_1164() !== ParticleConstants.field_1319) {
                                var22 = (var22 * 4) / 1024;
                            }
                        }
                        const var23 = var5.method_1184() * 50;
                        const var24 = var5.method_1185() * 50;
                        let var25: number | undefined = undefined;
                        if (var21 !== undefined) {
                            var25 = (var15 * var5.method_1167()) / 100;
                        }
                        let var26: number | undefined = undefined;
                        if (var18 !== undefined) {
                            var26 = (var15 * var5.method_1171()) / 100;
                        }
                        let var27: number | undefined = undefined;
                        let var28: number | undefined = undefined;
                        if (var11 !== undefined) {
                            var27 = (var15 * var5.method_1176()) / 100;
                            var28 = (var15 * var5.method_1177()) / 100;
                        }
                        ParticleManager.#field_4857[var4] = new (
                            ParticleEmitterTemplate as (new (arg0: unknown) => ParticleEmitterTemplate) & typeof ParticleEmitterTemplate
                        )({
                            myID: var4,
                            field_1323: var5.method_1158(),
                            field_1324: var5.method_1159(),
                            field_1325: var5.method_1160(),
                            field_1326: var5.method_1161(),
                            field_1327: var12,
                            field_1328: var13,
                            field_1303: var5.method_1182(),
                            field_1297: var14,
                            field_1298: var15,
                            field_1280: var19,
                            field_1281: var20,
                            field_1284: var21,
                            field_1285: var25,
                            field_1329: var5.method_1164(),
                            field_1330: var22,
                            field_1286: var16,
                            field_1287: var17,
                            field_1288: var18,
                            field_1289: var26,
                            field_1331: var7,
                            field_1332: var9,
                            field_1333: var5.method_1174(),
                            field_1334: var11,
                            field_1335: var27,
                            field_1295: var28,
                            textureID: var5.method_901(),
                            field_1336: var5.method_1183(),
                            field_1337: var5.method_1189(),
                            field_392: var5.method_306(),
                            field_1311: var23,
                            field_1312: var24,
                            field_1308: var5.method_1186(),
                            field_1309: var5.method_1187(),
                            field_1310: var5.method_1188(),
                            field_1316: var5.method_1190()
                        });
                    }
                }
                ParticleManager.#field_4858 = field_4855!.method_1194();
                const var29 = field_4855!.method_1195();
                ParticleManager.#field_4859 = new Array<{ serialize: () => unknown }>(ParticleManager.#field_4858);
                for (let var30 = 0; var30 < ParticleManager.#field_4858; var30++) {
                    const var31 = var29![var30];
                    if (var31 !== undefined) {
                        const var32 = var31.method_794();
                        var32[0] = (var32[0] * 50 * 50 * 0.5) / 1048576;
                        var32[1] = -(var32[1] * 50 * 50 * 0.5) / 1048576;
                        var32[2] = (var32[2] * 50 * 50 * 0.5) / 1048576;
                        ParticleManager.#field_4859[var30] = class_173({
                            myID: var30,
                            field_979: var32,
                            field_982: var31.method_795()
                        });
                    }
                }
                field_4855!.method_68();
                field_4855 = null;
            }
        }
    }
}

// 783 obf: bootstrap.fk.i
const field_4861 = ParticleManager.field_1392;
// 783 obf: bootstrap.fk.u
let field_4862 = 0;
// 783 obf: bootstrap.fk.j
const field_4863 = new Array<Particle>(field_4861);
// 783 obf: bootstrap.fk.k
const field_4864 = new IndexedList<ParticleSystem>();
// 783 obf: bootstrap.fk.a
let field_4865 = 0;
// 783 obf: bootstrap.fk.f
field_4850 = 0;
// 783 obf: bootstrap.fk.o
const field_4866 = new Uint32Array(field_4861);
// 783 obf: bootstrap.fk.h
let field_4867 = 0;
