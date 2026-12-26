import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bel = reset
// Candidate method: _dob = visibilityTest2
// Candidate method: _doe = intersectLine
// Candidate method: _fvf = setAABB
// Candidate method: _gyl = addChild
// Candidate method: _gyo = visibilityTest
// Candidate method: _gyq = makeTreeInvalid
// Candidate method: _gyw = setPositionXYZ
// Candidate method: _gzd = getWorldTranslation
// Candidate method: _gzj = getYaw
// Candidate method: _gzl = getWorldTransform
// Candidate method: _gzn = computeEyeDepth
// Candidate method: _gzo = calculateBounds
// Candidate method: _gzq = unionAABBWithChildren
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bid.b
const field_5704 = vec3.create();
// 855 obf: bootstrap.bid.a
const field_5705 = new Float32Array([0, 1, 0]);
// 855 obf: bootstrap.bid.d
const field_5706 = new Float32Array([1, 0, 0]);

// 855 obf: bootstrap.bid
export class GraphNode {
    // 855 obf: bootstrap.bid.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1335: () => unknown; method_2187: () => Float32Array | number[] } | undefined;
    // 855 obf: bootstrap.bid._gxl
    private children:
        | {
              method_380: () => void;
              method_2183: (
                  arg0: number,
                  arg1: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_2184: (
                  arg0: number,
                  arg1: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_934: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_2185: () => void;
              method_2186: (arg0: boolean) => void;
              method_976: () => { translate: (arg0: unknown) => void };
              method_343: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 855 obf: bootstrap.bid._fci
    rotation: Float32Array;
    // 855 obf: bootstrap.bid._gxm
    readonly field_1638: Float32Array;
    // 855 obf: bootstrap.bid._gxn
    private worldPosition: Float32Array;
    // 855 obf: bootstrap.bid._gxo
    private worldPositionDirty: boolean;
    // 855 obf: bootstrap.bid._gxq
    private readonly worldTransform: Float32Array;
    // 855 obf: bootstrap.bid._gxr
    private worldTransformDirty: boolean;
    // 855 obf: bootstrap.bid._gxt
    aabbUpdated: boolean;
    // 855 obf: bootstrap.bid._gxv
    field_1000: { method_942: () => void; method_928: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 855 obf: bootstrap.bid._gxw
    private worldAABB: AABB | undefined;
    // 855 obf: bootstrap.bid._ezx
    entity: { method_1809: () => boolean; method_934: unknown } | undefined;
    // 855 obf: bootstrap.bid._gxx
    private field_2420: number;
    // 855 obf: bootstrap.bid._gxy
    private readonly visibilityTestCycles: Int32Array;

    // 855 obf: bootstrap.bid.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_782(this.rotation);
        this.field_1638 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_1000 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_2420 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 855 obf: bootstrap.bid._jd
    method_93(): void {
        (mat4 as typeof mat4 & { method_942: (arg0: Float32Array<ArrayBufferLike>) => void }).method_942(this.worldTransform);
        if (this.field_1000 !== undefined) {
            this.field_1000.method_942();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_942();
        }
    }

    // 855 obf: bootstrap.bid._gxz
    method_1021():
        | {
              method_380: () => void;
              method_2183: (
                  arg0: number,
                  arg1: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_2184: (
                  arg0: number,
                  arg1: {
                      // 855 obf: bootstrap._oqc
                      method_932: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_934: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_2185: () => void;
              method_2186: (arg0: boolean) => void;
              method_976: () => { translate: (arg0: unknown) => void };
              method_343: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 855 obf: bootstrap.bid._gyb
    method_2188(): void {
        this.aabbUpdated = false;
    }

    // 855 obf: bootstrap.bid._fve
    method_976(): { method_942: () => void; method_928: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_1000;
    }

    // 855 obf: bootstrap.bid._fvf
    method_1822(arg0: Float32Array): void {
        if (this.field_1000 !== undefined) {
            this.field_1000.method_942();
        }
        (this.field_1000 as
            | { method_942: () => void; method_928: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gyd
    method_1338(): AABB | undefined {
        this.method_2189();
        return this.worldAABB;
    }

    // 855 obf: bootstrap.bid._gyf
    method_2190(arg0: unknown): void {
        this.entity = arg0 as { method_1809: () => boolean; method_934: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 855 obf: bootstrap.bid._gyg
    method_2191(): unknown {
        return this.entity;
    }

    // 855 obf: bootstrap.bid._gyh
    method_1337(): number {
        return this.field_2420;
    }

    // 855 obf: bootstrap.bid._bel
    method_380(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_380();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 855 obf: bootstrap.bid._gyj
    method_1901(): boolean {
        return this.parent !== undefined;
    }

    // 855 obf: bootstrap.bid._gyl
    method_1022(arg0: {
        method_1810: (arg0: GraphNode) => void;
        method_380: () => void;
        method_2183: (
            arg0: number,
            arg1: { method_932: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_932: (arg0: undefined) => boolean }
        ) => void;
        method_2184: (arg0: number, arg1: { method_932: (arg0: Rect) => boolean }, arg2: number) => void;
        method_934: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_2185: () => void;
        method_2186: (arg0: boolean) => void;
        method_976: () => { translate: (arg0: unknown) => void };
        method_343: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1810(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 855 obf: bootstrap._bel
                method_380: () => void;

                // 855 obf: bootstrap._dob
                method_2183: (
                    arg0: number,
                    arg1: {
                        // 855 obf: bootstrap._oqc
                        method_932: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 855 obf: bootstrap._oqc
                        method_932: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 855 obf: bootstrap._gyo
                method_2184: (
                    arg0: number,
                    arg1: {
                        // 855 obf: bootstrap._oqc
                        method_932: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 855 obf: bootstrap._doe
                method_934: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 855 obf: bootstrap._gyq
                method_2185: () => void;

                // 855 obf: bootstrap._gzq
                method_2186: (arg0: boolean) => void;

                // 855 obf: bootstrap._fve
                method_976: () => { translate: (arg0: unknown) => void };

                // 855 obf: bootstrap._gzb
                method_343: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 855 obf: bootstrap.bid.removeChild
    removeChild(arg0: { method_1810: (arg0: undefined) => void }): void {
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
        arg0.method_1810(undefined);
    }

    // 855 obf: bootstrap.bid._gyn
    method_2192(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 855 obf: bootstrap.bid._fui
    method_1810(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._dob
    method_2183(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._oqc
            method_932: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 855 obf: bootstrap._oqc
            method_932: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1338();
            if (var1 === undefined || (arg1.method_932 as ((arg0: typeof var1) => boolean) & typeof arg1.method_932)(var1) || (arg3 !== undefined && (arg3.method_932 as ((arg0: typeof var1) => boolean) & typeof arg3.method_932)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_2183(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.bid._gyo
    method_2184(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._oqc
            method_932: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1338();
            if (var1 === undefined || (arg1.method_932 as ((arg0: typeof var1) => boolean) & typeof arg1.method_932)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_2184(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.bid._doe
    method_934(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1809()) {
            if (this.entity.method_934 !== undefined) {
                if ((this.entity.method_934 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_934)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1338();
                if (var1 !== undefined) {
                    if (var1.method_934(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_934(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bid._gyq
    method_2185(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_2185();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 855 obf: bootstrap.bid._gys
    method_2193(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 855 obf: bootstrap.bid.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_1638, arg0);
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gyu
    method_2194(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_1638);
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gyw
    method_1899(arg0: number, arg1: number, arg2: number): void {
        this.field_1638[0] = arg0;
        this.field_1638[1] = arg1;
        this.field_1638[2] = arg2;
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gyx
    method_2195(arg0: number): void {
        this.field_1638[1] = arg0;
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gyz
    method_2196(): number {
        return this.field_1638[1];
    }

    // 855 obf: bootstrap.bid._gzb
    method_343(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_1638, arg0);
    }

    // 855 obf: bootstrap.bid._gzd
    method_1335(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_1638;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1335() as unknown[], this.field_1638, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 855 obf: bootstrap.bid.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_326(this.rotation, arg0);
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gzf
    method_2197(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gzg
    method_1898(arg0: number): void {
        quat4.method_781(field_5705, arg0, this.rotation);
        this.method_2185();
    }

    // 855 obf: bootstrap.bid._gzh
    method_858(arg0: number[] | Float32Array<ArrayBufferLike>): Float32Array<ArrayBufferLike> | number[] {
        return quat4.set(this.rotation, arg0);
    }

    // 855 obf: bootstrap.bid._gzj
    method_2198(): number {
        const var1 = this.method_2187();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_322(var1, field_5706, field_5704);
        const var5 = Math.atan2(field_5704[2], field_5704[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 855 obf: bootstrap.bid._gzl
    method_2187(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_350(this.rotation, this.field_1638, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_326(this.parent.method_2187(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 855 obf: bootstrap.bid._gzn
    method_2199(arg0: number[]): void {
        const var1 = this.method_1338();
        if (var1 !== undefined) {
            var1.method_930(field_5704);
            this.field_2420 = arg0[2] * field_5704[0] + arg0[6] * field_5704[1] + arg0[10] * field_5704[2] + arg0[14];
        } else {
            vec3.set(this.method_1335(), field_5704);
            this.field_2420 = arg0[2] * field_5704[0] + arg0[6] * field_5704[1] + arg0[10] * field_5704[2] + arg0[14];
        }
    }

    // 855 obf: bootstrap.bid._gzo
    method_2189(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_1000 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_942: () => void;
                        method_928: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_1000);
            } else {
                (
                    this.worldAABB.method_926 as ((arg0: {
                        method_942: () => void;
                        method_928: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_926
                )(this.field_1000);
            }
            this.worldAABB.transform(this.method_2187());
        }
        this.aabbUpdated = true;
    }

    // 855 obf: bootstrap.bid._gzq
    method_2186(arg0: unknown): undefined {
        if (this.field_1000 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_2186(true);
                }
                const var3 = var2.method_976();
                if (var3 !== undefined) {
                    var2.method_343(field_5704);
                    var3.translate(field_5704);
                    this.field_1000.method_928(var3);
                    var3.translate((vec3.method_327 as ((arg0: typeof field_5704) => number[]) & typeof vec3.method_327)(field_5704));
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
