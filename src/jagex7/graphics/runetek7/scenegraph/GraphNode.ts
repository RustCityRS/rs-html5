import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bki = reset
// Candidate method: _dog = visibilityTest2
// Candidate method: _doj = intersectLine
// Candidate method: _frd = setAABB
// Candidate method: _gri = addChild
// Candidate method: _grl = visibilityTest
// Candidate method: _grn = makeTreeInvalid
// Candidate method: _grs = setPositionXYZ
// Candidate method: _grx = getWorldTranslation
// Candidate method: _gsd = getYaw
// Candidate method: _gsf = getWorldTransform
// Candidate method: _gsh = computeEyeDepth
// Candidate method: _gsj = calculateBounds
// Candidate method: _gsl = unionAABBWithChildren
// Candidate method: _it = destroy

// 783 obf: bootstrap.bhd.b
const field_4903 = vec3.create();
// 783 obf: bootstrap.bhd.a
const field_4904 = new Float32Array([0, 1, 0]);
// 783 obf: bootstrap.bhd.d
const field_4905 = new Float32Array([1, 0, 0]);

// 783 obf: bootstrap.bhd
export class GraphNode {
    // 783 obf: bootstrap.bhd.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1432: () => unknown; method_1433: () => Float32Array | number[] } | undefined;
    // 783 obf: bootstrap.bhd._gqj
    private children:
        | {
              method_388: () => void;
              method_1428: (
                  arg0: number,
                  arg1: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1429: (
                  arg0: number,
                  arg1: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_1253: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1430: () => void;
              method_1431: (arg0: boolean) => void;
              method_1287: () => { translate: (arg0: unknown) => void };
              method_615: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 783 obf: bootstrap.bhd._fah
    rotation: Float32Array;
    // 783 obf: bootstrap.bhd._gqk
    readonly field_1452: Float32Array;
    // 783 obf: bootstrap.bhd._gql
    private worldPosition: Float32Array;
    // 783 obf: bootstrap.bhd._gqm
    private worldPositionDirty: boolean;
    // 783 obf: bootstrap.bhd._gqn
    private readonly worldTransform: Float32Array;
    // 783 obf: bootstrap.bhd._gqp
    private worldTransformDirty: boolean;
    // 783 obf: bootstrap.bhd._gqq
    aabbUpdated: boolean;
    // 783 obf: bootstrap.bhd._gqs
    field_1385: { method_1261: () => void; method_1247: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 783 obf: bootstrap.bhd._gqt
    private worldAABB: AABB | undefined;
    // 783 obf: bootstrap.bhd._exp
    entity: { method_1434: () => boolean; method_1253: unknown } | undefined;
    // 783 obf: bootstrap.bhd._gqu
    private field_1453: number;
    // 783 obf: bootstrap.bhd._gqw
    private readonly visibilityTestCycles: Int32Array;

    // 783 obf: bootstrap.bhd.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_627(this.rotation);
        this.field_1452 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_1385 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_1453 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 783 obf: bootstrap.bhd._it
    method_68(): void {
        (mat4 as typeof mat4 & { method_1261: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1261(this.worldTransform);
        if (this.field_1385 !== undefined) {
            this.field_1385.method_1261();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_1261();
        }
    }

    // 783 obf: bootstrap.bhd._gqx
    method_1435():
        | {
              method_388: () => void;
              method_1428: (
                  arg0: number,
                  arg1: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1429: (
                  arg0: number,
                  arg1: {
                      // 783 obf: bootstrap._nul
                      method_1251: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_1253: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1430: () => void;
              method_1431: (arg0: boolean) => void;
              method_1287: () => { translate: (arg0: unknown) => void };
              method_615: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 783 obf: bootstrap.bhd._gqz
    method_1436(): void {
        this.aabbUpdated = false;
    }

    // 783 obf: bootstrap.bhd._frb
    method_1287(): { method_1261: () => void; method_1247: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_1385;
    }

    // 783 obf: bootstrap.bhd._frd
    method_1437(arg0: Float32Array): void {
        if (this.field_1385 !== undefined) {
            this.field_1385.method_1261();
        }
        (this.field_1385 as
            | { method_1261: () => void; method_1247: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._gra
    method_1438(): AABB | undefined {
        this.method_1439();
        return this.worldAABB;
    }

    // 783 obf: bootstrap.bhd._grc
    method_1440(arg0: unknown): void {
        this.entity = arg0 as { method_1434: () => boolean; method_1253: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 783 obf: bootstrap.bhd._gre
    method_1441(): unknown {
        return this.entity;
    }

    // 783 obf: bootstrap.bhd._grg
    method_1442(): number {
        return this.field_1453;
    }

    // 783 obf: bootstrap.bhd._bki
    method_388(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_388();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 783 obf: bootstrap.bhd._grh
    method_1443(): boolean {
        return this.parent !== undefined;
    }

    // 783 obf: bootstrap.bhd._gri
    method_1444(arg0: {
        method_1445: (arg0: GraphNode) => void;
        method_388: () => void;
        method_1428: (
            arg0: number,
            arg1: { method_1251: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_1251: (arg0: undefined) => boolean }
        ) => void;
        method_1429: (arg0: number, arg1: { method_1251: (arg0: Rect) => boolean }, arg2: number) => void;
        method_1253: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1430: () => void;
        method_1431: (arg0: boolean) => void;
        method_1287: () => { translate: (arg0: unknown) => void };
        method_615: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1445(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 783 obf: bootstrap._bki
                method_388: () => void;

                // 783 obf: bootstrap._dog
                method_1428: (
                    arg0: number,
                    arg1: {
                        // 783 obf: bootstrap._nul
                        method_1251: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 783 obf: bootstrap._nul
                        method_1251: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 783 obf: bootstrap._grl
                method_1429: (
                    arg0: number,
                    arg1: {
                        // 783 obf: bootstrap._nul
                        method_1251: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 783 obf: bootstrap._doj
                method_1253: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 783 obf: bootstrap._grn
                method_1430: () => void;

                // 783 obf: bootstrap._gsl
                method_1431: (arg0: boolean) => void;

                // 783 obf: bootstrap._frb
                method_1287: () => { translate: (arg0: unknown) => void };

                // 783 obf: bootstrap._grw
                method_615: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 783 obf: bootstrap.bhd.removeChild
    removeChild(arg0: { method_1445: (arg0: undefined) => void }): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                if ((this.children[var1] as NonNullable<typeof this.children>[number] | typeof arg0) === arg0) {
                    if (this.children.length === 1) {
                        this.children = undefined;
                    } else {
                        this.children.splice(var1, 1);
                    }
                    this.aabbUpdated = false;
                    break;
                }
            }
        }
        arg0.method_1445(undefined);
    }

    // 783 obf: bootstrap.bhd._grk
    method_1446(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 783 obf: bootstrap.bhd._fqg
    method_1445(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._dog
    method_1428(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._nul
            method_1251: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 783 obf: bootstrap._nul
            method_1251: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1438();
            if (var1 === undefined || (arg1.method_1251 as ((arg0: typeof var1) => boolean) & typeof arg1.method_1251)(var1) || (arg3 !== undefined && (arg3.method_1251 as ((arg0: typeof var1) => boolean) & typeof arg3.method_1251)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1428(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.bhd._grl
    method_1429(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._nul
            method_1251: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1438();
            if (var1 === undefined || (arg1.method_1251 as ((arg0: typeof var1) => boolean) & typeof arg1.method_1251)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1429(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.bhd._doj
    method_1253(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1434()) {
            if (this.entity.method_1253 !== undefined) {
                if ((this.entity.method_1253 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_1253)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1438();
                if (var1 !== undefined) {
                    if (var1.method_1253(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_1253(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bhd._grn
    method_1430(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1430();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 783 obf: bootstrap.bhd._gro
    method_1447(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 783 obf: bootstrap.bhd.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_1452, arg0);
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._grq
    method_1448(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_1452);
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._grs
    method_1449(arg0: number, arg1: number, arg2: number): void {
        this.field_1452[0] = arg0;
        this.field_1452[1] = arg1;
        this.field_1452[2] = arg2;
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._grt
    method_1450(arg0: number): void {
        this.field_1452[1] = arg0;
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._gru
    method_1451(): number {
        return this.field_1452[1];
    }

    // 783 obf: bootstrap.bhd._grw
    method_615(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_1452, arg0);
    }

    // 783 obf: bootstrap.bhd._grx
    method_1432(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_1452;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1432() as unknown[], this.field_1452, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 783 obf: bootstrap.bhd.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_598(this.rotation, arg0);
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._grz
    method_1452(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._gsb
    method_1453(arg0: number): void {
        quat4.method_626(field_4904, arg0, this.rotation);
        this.method_1430();
    }

    // 783 obf: bootstrap.bhd._gsc
    method_1237(arg0: number[] | Float32Array<ArrayBufferLike>): Float32Array<ArrayBufferLike> | number[] {
        return quat4.set(this.rotation, arg0);
    }

    // 783 obf: bootstrap.bhd._gsd
    method_1454(): number {
        const var1 = this.method_1433();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_594(var1, field_4905, field_4903);
        const var5 = Math.atan2(field_4903[2], field_4903[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 783 obf: bootstrap.bhd._gsf
    method_1433(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_622(this.rotation, this.field_1452, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_598(this.parent.method_1433(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 783 obf: bootstrap.bhd._gsh
    method_1455(arg0: number[]): void {
        const var1 = this.method_1438();
        if (var1 !== undefined) {
            var1.method_1249(field_4903);
            this.field_1453 = arg0[2] * field_4903[0] + arg0[6] * field_4903[1] + arg0[10] * field_4903[2] + arg0[14];
        } else {
            vec3.set(this.method_1432(), field_4903);
            this.field_1453 = arg0[2] * field_4903[0] + arg0[6] * field_4903[1] + arg0[10] * field_4903[2] + arg0[14];
        }
    }

    // 783 obf: bootstrap.bhd._gsj
    method_1439(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_1385 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_1261: () => void;
                        method_1247: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_1385);
            } else {
                (
                    this.worldAABB.method_1245 as ((arg0: {
                        method_1261: () => void;
                        method_1247: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_1245
                )(this.field_1385);
            }
            this.worldAABB.transform(this.method_1433());
        }
        this.aabbUpdated = true;
    }

    // 783 obf: bootstrap.bhd._gsl
    method_1431(arg0: unknown): undefined {
        if (this.field_1385 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1431(true);
                }
                const var3 = var2.method_1287();
                if (var3 !== undefined) {
                    var2.method_615(field_4903);
                    var3.translate(field_4903);
                    this.field_1385.method_1247(var3);
                    var3.translate((vec3.method_599 as ((arg0: typeof field_4903) => number[]) & typeof vec3.method_599)(field_4903));
                }
            }
            this.aabbUpdated = false;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
