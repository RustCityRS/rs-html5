import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bkr = reset
// Candidate method: _dqz = visibilityTest2
// Candidate method: _drc = intersectLine
// Candidate method: _fwz = setAABB
// Candidate method: _gyc = addChild
// Candidate method: _gyf = visibilityTest
// Candidate method: _gyg = makeTreeInvalid
// Candidate method: _gyk = setPositionXYZ
// Candidate method: _gyq = getWorldTranslation
// Candidate method: _gyv = getYaw
// Candidate method: _gyx = getWorldTransform
// Candidate method: _gyz = computeEyeDepth
// Candidate method: _gzb = calculateBounds
// Candidate method: _gzc = unionAABBWithChildren
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bwo.b
const field_5431 = vec3.create();
// 822 obf: bootstrap.bwo.a
const field_5432 = new Float32Array([0, 1, 0]);
// 822 obf: bootstrap.bwo.d
const field_5433 = new Float32Array([1, 0, 0]);

// 822 obf: bootstrap.bwo
export class GraphNode {
    // 822 obf: bootstrap.bwo.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1671: () => unknown; method_1869: () => Float32Array | number[] } | undefined;
    // 822 obf: bootstrap.bwo._gxc
    private children:
        | {
              method_33: () => void;
              method_1865: (
                  arg0: number,
                  arg1: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1866: (
                  arg0: number,
                  arg1: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_631: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1867: () => void;
              method_1868: (arg0: boolean) => void;
              method_939: () => { translate: (arg0: unknown) => void };
              method_251: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 822 obf: bootstrap.bwo._ffx
    rotation: Float32Array;
    // 822 obf: bootstrap.bwo._gxd
    readonly field_1460: Float32Array;
    // 822 obf: bootstrap.bwo._gxf
    private worldPosition: Float32Array;
    // 822 obf: bootstrap.bwo._gxg
    private worldPositionDirty: boolean;
    // 822 obf: bootstrap.bwo._gxi
    private readonly worldTransform: Float32Array;
    // 822 obf: bootstrap.bwo._gxj
    private worldTransformDirty: boolean;
    // 822 obf: bootstrap.bwo._gxk
    aabbUpdated: boolean;
    // 822 obf: bootstrap.bwo._gxl
    field_709: { method_639: () => void; method_625: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 822 obf: bootstrap.bwo._gxm
    private worldAABB: AABB | undefined;
    // 822 obf: bootstrap.bwo._fdl
    entity: { method_1628: () => boolean; method_631: unknown } | undefined;
    // 822 obf: bootstrap.bwo._gxo
    private field_1824: number;
    // 822 obf: bootstrap.bwo._gxp
    private readonly visibilityTestCycles: Int32Array;

    // 822 obf: bootstrap.bwo.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_547(this.rotation);
        this.field_1460 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_709 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_1824 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 822 obf: bootstrap.bwo._jk
    method_150(): void {
        (mat4 as typeof mat4 & { method_639: (arg0: Float32Array<ArrayBufferLike>) => void }).method_639(this.worldTransform);
        if (this.field_709 !== undefined) {
            this.field_709.method_639();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_639();
        }
    }

    // 822 obf: bootstrap.bwo._gxr
    method_1236():
        | {
              method_33: () => void;
              method_1865: (
                  arg0: number,
                  arg1: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1866: (
                  arg0: number,
                  arg1: {
                      // 822 obf: bootstrap._ojl
                      method_629: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_631: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1867: () => void;
              method_1868: (arg0: boolean) => void;
              method_939: () => { translate: (arg0: unknown) => void };
              method_251: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 822 obf: bootstrap.bwo._gxs
    method_1870(): void {
        this.aabbUpdated = false;
    }

    // 822 obf: bootstrap.bwo._fwx
    method_939(): { method_639: () => void; method_625: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_709;
    }

    // 822 obf: bootstrap.bwo._fwz
    method_1642(arg0: Float32Array): void {
        if (this.field_709 !== undefined) {
            this.field_709.method_639();
        }
        (this.field_709 as
            | { method_639: () => void; method_625: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gxu
    method_1820(): AABB | undefined {
        this.method_1871();
        return this.worldAABB;
    }

    // 822 obf: bootstrap.bwo._gxv
    method_1872(arg0: unknown): void {
        this.entity = arg0 as { method_1628: () => boolean; method_631: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 822 obf: bootstrap.bwo._gxx
    method_1873(): unknown {
        return this.entity;
    }

    // 822 obf: bootstrap.bwo._gxy
    method_1874(): number {
        return this.field_1824;
    }

    // 822 obf: bootstrap.bwo._bkr
    method_33(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_33();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 822 obf: bootstrap.bwo._gya
    method_1823(): boolean {
        return this.parent !== undefined;
    }

    // 822 obf: bootstrap.bwo._gyc
    method_1237(arg0: {
        method_1629: (arg0: GraphNode) => void;
        method_33: () => void;
        method_1865: (
            arg0: number,
            arg1: { method_629: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_629: (arg0: undefined) => boolean }
        ) => void;
        method_1866: (arg0: number, arg1: { method_629: (arg0: Rect) => boolean }, arg2: number) => void;
        method_631: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1867: () => void;
        method_1868: (arg0: boolean) => void;
        method_939: () => { translate: (arg0: unknown) => void };
        method_251: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1629(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 822 obf: bootstrap._bkr
                method_33: () => void;

                // 822 obf: bootstrap._dqz
                method_1865: (
                    arg0: number,
                    arg1: {
                        // 822 obf: bootstrap._ojl
                        method_629: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 822 obf: bootstrap._ojl
                        method_629: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 822 obf: bootstrap._gyf
                method_1866: (
                    arg0: number,
                    arg1: {
                        // 822 obf: bootstrap._ojl
                        method_629: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 822 obf: bootstrap._drc
                method_631: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 822 obf: bootstrap._gyg
                method_1867: () => void;

                // 822 obf: bootstrap._gzc
                method_1868: (arg0: boolean) => void;

                // 822 obf: bootstrap._fwx
                method_939: () => { translate: (arg0: unknown) => void };

                // 822 obf: bootstrap._gyp
                method_251: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 822 obf: bootstrap.bwo.removeChild
    removeChild(arg0: { method_1629: (arg0: undefined) => void }): void {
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
        arg0.method_1629(undefined);
    }

    // 822 obf: bootstrap.bwo._gyd
    method_1816(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 822 obf: bootstrap.bwo._fwa
    method_1629(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._dqz
    method_1865(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._ojl
            method_629: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 822 obf: bootstrap._ojl
            method_629: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1820();
            if (var1 === undefined || (arg1.method_629 as ((arg0: typeof var1) => boolean) & typeof arg1.method_629)(var1) || (arg3 !== undefined && (arg3.method_629 as ((arg0: typeof var1) => boolean) & typeof arg3.method_629)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1865(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.bwo._gyf
    method_1866(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._ojl
            method_629: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1820();
            if (var1 === undefined || (arg1.method_629 as ((arg0: typeof var1) => boolean) & typeof arg1.method_629)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1866(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.bwo._drc
    method_631(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1628()) {
            if (this.entity.method_631 !== undefined) {
                if ((this.entity.method_631 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_631)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1820();
                if (var1 !== undefined) {
                    if (var1.method_631(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_631(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bwo._gyg
    method_1867(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1867();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 822 obf: bootstrap.bwo._gyi
    method_1875(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 822 obf: bootstrap.bwo.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_1460, arg0);
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gyj
    method_1822(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_1460);
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gyk
    method_1876(arg0: number, arg1: number, arg2: number): void {
        this.field_1460[0] = arg0;
        this.field_1460[1] = arg1;
        this.field_1460[2] = arg2;
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gym
    method_1826(arg0: number): void {
        this.field_1460[1] = arg0;
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gyo
    method_1877(): number {
        return this.field_1460[1];
    }

    // 822 obf: bootstrap.bwo._gyp
    method_251(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_1460, arg0);
    }

    // 822 obf: bootstrap.bwo._gyq
    method_1671(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_1460;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1671() as unknown[], this.field_1460, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 822 obf: bootstrap.bwo.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_227(this.rotation, arg0);
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gyr
    method_1828(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gys
    method_1878(arg0: number): void {
        quat4.method_546(field_5432, arg0, this.rotation);
        this.method_1867();
    }

    // 822 obf: bootstrap.bwo._gyu
    method_350(arg0: number[] | Float32Array<ArrayBufferLike>): number[] | Float32Array<ArrayBufferLike> {
        return quat4.set(this.rotation, arg0);
    }

    // 822 obf: bootstrap.bwo._gyv
    method_1879(): number {
        const var1 = this.method_1869();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_243(var1, field_5433, field_5431);
        const var5 = Math.atan2(field_5431[2], field_5431[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 822 obf: bootstrap.bwo._gyx
    method_1869(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_258(this.rotation, this.field_1460, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_227(this.parent.method_1869(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 822 obf: bootstrap.bwo._gyz
    method_1880(arg0: number[]): void {
        const var1 = this.method_1820();
        if (var1 !== undefined) {
            var1.method_627(field_5431);
            this.field_1824 = arg0[2] * field_5431[0] + arg0[6] * field_5431[1] + arg0[10] * field_5431[2] + arg0[14];
        } else {
            vec3.set(this.method_1671(), field_5431);
            this.field_1824 = arg0[2] * field_5431[0] + arg0[6] * field_5431[1] + arg0[10] * field_5431[2] + arg0[14];
        }
    }

    // 822 obf: bootstrap.bwo._gzb
    method_1871(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_709 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_639: () => void;
                        method_625: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_709);
            } else {
                (
                    this.worldAABB.method_623 as ((arg0: {
                        method_639: () => void;
                        method_625: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_623
                )(this.field_709);
            }
            this.worldAABB.transform(this.method_1869());
        }
        this.aabbUpdated = true;
    }

    // 822 obf: bootstrap.bwo._gzc
    method_1868(arg0: unknown): undefined {
        if (this.field_709 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1868(true);
                }
                const var3 = var2.method_939();
                if (var3 !== undefined) {
                    var2.method_251(field_5431);
                    var3.translate(field_5431);
                    this.field_709.method_625(var3);
                    var3.translate((vec3.method_228 as ((arg0: typeof field_5431) => number[]) & typeof vec3.method_228)(field_5431));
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
