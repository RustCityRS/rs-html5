import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bkr = reset
// Candidate method: _dpd = visibilityTest2
// Candidate method: _dpf = intersectLine
// Candidate method: _fre = setAABB
// Candidate method: _grs = addChild
// Candidate method: _grv = visibilityTest
// Candidate method: _grx = makeTreeInvalid
// Candidate method: _gsc = setPositionXYZ
// Candidate method: _gsi = getWorldTranslation
// Candidate method: _gsp = getYaw
// Candidate method: _gsr = getWorldTransform
// Candidate method: _gst = computeEyeDepth
// Candidate method: _gsv = calculateBounds
// Candidate method: _gsw = unionAABBWithChildren
// Candidate method: _iq = destroy

// 780 obf: bootstrap.ox.b
const field_5104 = vec3.create();
// 780 obf: bootstrap.ox.a
const field_5105 = new Float32Array([0, 1, 0]);
// 780 obf: bootstrap.ox.d
const field_5106 = new Float32Array([1, 0, 0]);

// 780 obf: bootstrap.ox
export class GraphNode {
    // 780 obf: bootstrap.ox.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1435: () => unknown; method_1533: () => Float32Array | number[] } | undefined;
    // 780 obf: bootstrap.ox._gqq
    private children:
        | {
              method_179: () => void;
              method_1529: (
                  arg0: number,
                  arg1: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1530: (
                  arg0: number,
                  arg1: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_1030: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1531: () => void;
              method_1532: (arg0: boolean) => void;
              method_1058: () => { translate: (arg0: unknown) => void };
              method_46: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 780 obf: bootstrap.ox._faj
    rotation: Float32Array;
    // 780 obf: bootstrap.ox._gqs
    readonly field_953: Float32Array;
    // 780 obf: bootstrap.ox._gqt
    private worldPosition: Float32Array;
    // 780 obf: bootstrap.ox._gqu
    private worldPositionDirty: boolean;
    // 780 obf: bootstrap.ox._gqw
    private readonly worldTransform: Float32Array;
    // 780 obf: bootstrap.ox._gqy
    private worldTransformDirty: boolean;
    // 780 obf: bootstrap.ox._gra
    aabbUpdated: boolean;
    // 780 obf: bootstrap.ox._grc
    field_1125: { method_1038: () => void; method_1024: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 780 obf: bootstrap.ox._gre
    private worldAABB: AABB | undefined;
    // 780 obf: bootstrap.ox._eyc
    entity: { method_1359: () => boolean; method_1030: unknown } | undefined;
    // 780 obf: bootstrap.ox._grg
    private field_1697: number;
    // 780 obf: bootstrap.ox._grh
    private readonly visibilityTestCycles: Int32Array;

    // 780 obf: bootstrap.ox.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_958(this.rotation);
        this.field_953 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_1125 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_1697 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 780 obf: bootstrap.ox._iq
    method_607(): void {
        (mat4 as typeof mat4 & { method_1038: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1038(this.worldTransform);
        if (this.field_1125 !== undefined) {
            this.field_1125.method_1038();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_1038();
        }
    }

    // 780 obf: bootstrap.ox._gri
    method_1091():
        | {
              method_179: () => void;
              method_1529: (
                  arg0: number,
                  arg1: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1530: (
                  arg0: number,
                  arg1: {
                      // 780 obf: bootstrap._nuq
                      method_1028: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_1030: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1531: () => void;
              method_1532: (arg0: boolean) => void;
              method_1058: () => { translate: (arg0: unknown) => void };
              method_46: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 780 obf: bootstrap.ox._grj
    method_1534(): void {
        this.aabbUpdated = false;
    }

    // 780 obf: bootstrap.ox._frd
    method_1058(): { method_1038: () => void; method_1024: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_1125;
    }

    // 780 obf: bootstrap.ox._fre
    method_1406(arg0: Float32Array): void {
        if (this.field_1125 !== undefined) {
            this.field_1125.method_1038();
        }
        (this.field_1125 as
            | { method_1038: () => void; method_1024: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._grl
    method_1535(): AABB | undefined {
        this.method_1536();
        return this.worldAABB;
    }

    // 780 obf: bootstrap.ox._grm
    method_1537(arg0: unknown): void {
        this.entity = arg0 as { method_1359: () => boolean; method_1030: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 780 obf: bootstrap.ox._gro
    method_1538(): unknown {
        return this.entity;
    }

    // 780 obf: bootstrap.ox._grp
    method_1539(): number {
        return this.field_1697;
    }

    // 780 obf: bootstrap.ox._bkr
    method_179(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_179();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 780 obf: bootstrap.ox._grq
    method_1540(): boolean {
        return this.parent !== undefined;
    }

    // 780 obf: bootstrap.ox._grs
    method_1092(arg0: {
        method_1393: (arg0: GraphNode) => void;
        method_179: () => void;
        method_1529: (
            arg0: number,
            arg1: { method_1028: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_1028: (arg0: undefined) => boolean }
        ) => void;
        method_1530: (arg0: number, arg1: { method_1028: (arg0: Rect) => boolean }, arg2: number) => void;
        method_1030: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1531: () => void;
        method_1532: (arg0: boolean) => void;
        method_1058: () => { translate: (arg0: unknown) => void };
        method_46: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1393(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 780 obf: bootstrap._bkr
                method_179: () => void;

                // 780 obf: bootstrap._dpd
                method_1529: (
                    arg0: number,
                    arg1: {
                        // 780 obf: bootstrap._nuq
                        method_1028: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 780 obf: bootstrap._nuq
                        method_1028: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 780 obf: bootstrap._grv
                method_1530: (
                    arg0: number,
                    arg1: {
                        // 780 obf: bootstrap._nuq
                        method_1028: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 780 obf: bootstrap._dpf
                method_1030: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 780 obf: bootstrap._grx
                method_1531: () => void;

                // 780 obf: bootstrap._gsw
                method_1532: (arg0: boolean) => void;

                // 780 obf: bootstrap._frd
                method_1058: () => { translate: (arg0: unknown) => void };

                // 780 obf: bootstrap._gsh
                method_46: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 780 obf: bootstrap.ox.removeChild
    removeChild(arg0: { method_1393: (arg0: undefined) => void }): void {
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
        arg0.method_1393(undefined);
    }

    // 780 obf: bootstrap.ox._gru
    method_1488(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 780 obf: bootstrap.ox._fqk
    method_1393(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._dpd
    method_1529(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._nuq
            method_1028: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 780 obf: bootstrap._nuq
            method_1028: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1535();
            if (var1 === undefined || (arg1.method_1028 as ((arg0: typeof var1) => boolean) & typeof arg1.method_1028)(var1) || (arg3 !== undefined && (arg3.method_1028 as ((arg0: typeof var1) => boolean) & typeof arg3.method_1028)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1529(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.ox._grv
    method_1530(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._nuq
            method_1028: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1535();
            if (var1 === undefined || (arg1.method_1028 as ((arg0: typeof var1) => boolean) & typeof arg1.method_1028)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1530(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.ox._dpf
    method_1030(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1359()) {
            if (this.entity.method_1030 !== undefined) {
                if ((this.entity.method_1030 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_1030)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1535();
                if (var1 !== undefined) {
                    if (var1.method_1030(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_1030(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 780 obf: bootstrap.ox._grx
    method_1531(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1531();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 780 obf: bootstrap.ox._grz
    method_1541(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 780 obf: bootstrap.ox.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_953, arg0);
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsa
    method_1486(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_953);
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsc
    method_1542(arg0: number, arg1: number, arg2: number): void {
        this.field_953[0] = arg0;
        this.field_953[1] = arg1;
        this.field_953[2] = arg2;
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsd
    method_1543(arg0: number): void {
        this.field_953[1] = arg0;
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsf
    method_1544(): number {
        return this.field_953[1];
    }

    // 780 obf: bootstrap.ox._gsh
    method_46(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_953, arg0);
    }

    // 780 obf: bootstrap.ox._gsi
    method_1435(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_953;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1435() as unknown[], this.field_953, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 780 obf: bootstrap.ox.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_24(this.rotation, arg0);
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsk
    method_1487(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gsm
    method_1545(arg0: number): void {
        quat4.method_957(field_5105, arg0, this.rotation);
        this.method_1531();
    }

    // 780 obf: bootstrap.ox._gso
    method_845(arg0: number[] | Float32Array<ArrayBufferLike>): number[] | Float32Array<ArrayBufferLike> {
        return quat4.set(this.rotation, arg0);
    }

    // 780 obf: bootstrap.ox._gsp
    method_1546(): number {
        const var1 = this.method_1533();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_38(var1, field_5106, field_5104);
        const var5 = Math.atan2(field_5104[2], field_5104[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 780 obf: bootstrap.ox._gsr
    method_1533(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_53(this.rotation, this.field_953, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_24(this.parent.method_1533(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 780 obf: bootstrap.ox._gst
    method_1547(arg0: number[]): void {
        const var1 = this.method_1535();
        if (var1 !== undefined) {
            var1.method_1026(field_5104);
            this.field_1697 = arg0[2] * field_5104[0] + arg0[6] * field_5104[1] + arg0[10] * field_5104[2] + arg0[14];
        } else {
            vec3.set(this.method_1435(), field_5104);
            this.field_1697 = arg0[2] * field_5104[0] + arg0[6] * field_5104[1] + arg0[10] * field_5104[2] + arg0[14];
        }
    }

    // 780 obf: bootstrap.ox._gsv
    method_1536(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_1125 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_1038: () => void;
                        method_1024: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_1125);
            } else {
                (
                    this.worldAABB.method_1022 as ((arg0: {
                        method_1038: () => void;
                        method_1024: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_1022
                )(this.field_1125);
            }
            this.worldAABB.transform(this.method_1533());
        }
        this.aabbUpdated = true;
    }

    // 780 obf: bootstrap.ox._gsw
    method_1532(arg0: unknown): undefined {
        if (this.field_1125 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1532(true);
                }
                const var3 = var2.method_1058();
                if (var3 !== undefined) {
                    var2.method_46(field_5104);
                    var3.translate(field_5104);
                    this.field_1125.method_1024(var3);
                    var3.translate((vec3.method_25 as ((arg0: typeof field_5104) => number[]) & typeof vec3.method_25)(field_5104));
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
