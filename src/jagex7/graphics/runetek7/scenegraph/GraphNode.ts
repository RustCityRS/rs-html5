import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bfn = reset
// Candidate method: _fxv = setAABB
// Candidate method: _had = addChild
// Candidate method: _hag = visibilityTest
// Candidate method: _hah = makeTreeInvalid
// Candidate method: _ham = setPositionXYZ
// Candidate method: _hat = getWorldTranslation
// Candidate method: _hba = getYaw
// Candidate method: _hbb = getWorldTransform
// Candidate method: _hbc = computeEyeDepth
// Candidate method: _hbd = calculateBounds
// Candidate method: _hbe = unionAABBWithChildren
// Candidate method: _je = destroy

// 831 obf: bootstrap.bmw.b
const field_5540 = vec3.create();
// 831 obf: bootstrap.bmw.a
const field_5541 = new Float32Array([0, 1, 0]);
// 831 obf: bootstrap.bmw.d
const field_5542 = new Float32Array([1, 0, 0]);

// 831 obf: bootstrap.bmw
export class GraphNode {
    // 831 obf: bootstrap.bmw.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1678: () => unknown; method_1883: () => Float32Array | number[] } | undefined;
    // 831 obf: bootstrap.bmw._gyz
    private children:
        | {
              method_154: () => void;
              visibilityTest2: (
                  arg0: number,
                  arg1: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1880: (
                  arg0: number,
                  arg1: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1881: () => void;
              method_1882: (arg0: boolean) => void;
              method_1024: () => { translate: (arg0: unknown) => void };
              method_375: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 831 obf: bootstrap.bmw._fgg
    rotation: Float32Array;
    // 831 obf: bootstrap.bmw._gzb
    readonly field_1920: Float32Array;
    // 831 obf: bootstrap.bmw._gzc
    private worldPosition: Float32Array;
    // 831 obf: bootstrap.bmw._gze
    private worldPositionDirty: boolean;
    // 831 obf: bootstrap.bmw._gzf
    private readonly worldTransform: Float32Array;
    // 831 obf: bootstrap.bmw._gzh
    private worldTransformDirty: boolean;
    // 831 obf: bootstrap.bmw._gzj
    aabbUpdated: boolean;
    // 831 obf: bootstrap.bmw._gzk
    field_1497: { method_1007: () => void; method_994: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 831 obf: bootstrap.bmw._gzl
    private worldAABB: AABB | undefined;
    // 831 obf: bootstrap.bmw._fdt
    entity: { method_1635: () => boolean; intersectLine: unknown } | undefined;
    // 831 obf: bootstrap.bmw._gzn
    private field_2329: number;
    // 831 obf: bootstrap.bmw._gzp
    private readonly visibilityTestCycles: Int32Array;

    // 831 obf: bootstrap.bmw.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_606(this.rotation);
        this.field_1920 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_1497 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_2329 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 831 obf: bootstrap.bmw._je
    method_420(): void {
        (mat4 as typeof mat4 & { method_1007: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1007(this.worldTransform);
        if (this.field_1497 !== undefined) {
            this.field_1497.method_1007();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_1007();
        }
    }

    // 831 obf: bootstrap.bmw._gzr
    method_1058():
        | {
              method_154: () => void;
              visibilityTest2: (
                  arg0: number,
                  arg1: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1880: (
                  arg0: number,
                  arg1: {
                      // 831 obf: bootstrap._opz
                      method_998: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1881: () => void;
              method_1882: (arg0: boolean) => void;
              method_1024: () => { translate: (arg0: unknown) => void };
              method_375: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 831 obf: bootstrap.bmw._gzt
    method_1884(): void {
        this.aabbUpdated = false;
    }

    // 831 obf: bootstrap.bmw._fxu
    method_1024(): { method_1007: () => void; method_994: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_1497;
    }

    // 831 obf: bootstrap.bmw._fxv
    method_1649(arg0: Float32Array): void {
        if (this.field_1497 !== undefined) {
            this.field_1497.method_1007();
        }
        (this.field_1497 as
            | { method_1007: () => void; method_994: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._gzv
    method_1821(): AABB | undefined {
        this.method_1885();
        return this.worldAABB;
    }

    // 831 obf: bootstrap.bmw._gzx
    method_1886(arg0: unknown): void {
        this.entity = arg0 as { method_1635: () => boolean; intersectLine: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 831 obf: bootstrap.bmw._gzy
    method_1887(): unknown {
        return this.entity;
    }

    // 831 obf: bootstrap.bmw._haa
    method_1888(): number {
        return this.field_2329;
    }

    // 831 obf: bootstrap.bmw._bfn
    method_154(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_154();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 831 obf: bootstrap.bmw._hab
    method_1824(): boolean {
        return this.parent !== undefined;
    }

    // 831 obf: bootstrap.bmw._had
    method_1059(arg0: {
        method_1636: (arg0: GraphNode) => void;
        method_154: () => void;
        visibilityTest2: (
            arg0: number,
            arg1: { method_998: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_998: (arg0: undefined) => boolean }
        ) => void;
        method_1880: (arg0: number, arg1: { method_998: (arg0: Rect) => boolean }, arg2: number) => void;
        intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1881: () => void;
        method_1882: (arg0: boolean) => void;
        method_1024: () => { translate: (arg0: unknown) => void };
        method_375: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1636(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 831 obf: bootstrap._bfn
                method_154: () => void;

                // 831 obf: bootstrap._dqz
                visibilityTest2: (
                    arg0: number,
                    arg1: {
                        // 831 obf: bootstrap._opz
                        method_998: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 831 obf: bootstrap._opz
                        method_998: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 831 obf: bootstrap._hag
                method_1880: (
                    arg0: number,
                    arg1: {
                        // 831 obf: bootstrap._opz
                        method_998: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 831 obf: bootstrap._drd
                intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 831 obf: bootstrap._hah
                method_1881: () => void;

                // 831 obf: bootstrap._hbe
                method_1882: (arg0: boolean) => void;

                // 831 obf: bootstrap._fxu
                method_1024: () => { translate: (arg0: unknown) => void };

                // 831 obf: bootstrap._har
                method_375: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 831 obf: bootstrap.bmw.removeChild
    removeChild(arg0: { method_1636: (arg0: undefined) => void }): void {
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
        arg0.method_1636(undefined);
    }

    // 831 obf: bootstrap.bmw._hae
    method_1817(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 831 obf: bootstrap.bmw._fwy
    method_1636(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._dqz
    visibilityTest2(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._opz
            method_998: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 831 obf: bootstrap._opz
            method_998: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1821();
            if (var1 === undefined || (arg1.method_998 as ((arg0: typeof var1) => boolean) & typeof arg1.method_998)(var1) || (arg3 !== undefined && (arg3.method_998 as ((arg0: typeof var1) => boolean) & typeof arg3.method_998)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].visibilityTest2(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.bmw._hag
    method_1880(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._opz
            method_998: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1821();
            if (var1 === undefined || (arg1.method_998 as ((arg0: typeof var1) => boolean) & typeof arg1.method_998)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1880(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.bmw._drd
    intersectLine(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1635()) {
            if (this.entity.intersectLine !== undefined) {
                if ((this.entity.intersectLine as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.intersectLine)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1821();
                if (var1 !== undefined) {
                    if (var1.intersectLine(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].intersectLine(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 831 obf: bootstrap.bmw._hah
    method_1881(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1881();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 831 obf: bootstrap.bmw._haj
    method_1889(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 831 obf: bootstrap.bmw.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_1920, arg0);
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._hak
    method_1823(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_1920);
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._ham
    method_1890(arg0: number, arg1: number, arg2: number): void {
        this.field_1920[0] = arg0;
        this.field_1920[1] = arg1;
        this.field_1920[2] = arg2;
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._han
    method_1827(arg0: number): void {
        this.field_1920[1] = arg0;
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._hap
    method_1891(): number {
        return this.field_1920[1];
    }

    // 831 obf: bootstrap.bmw._har
    method_375(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_1920, arg0);
    }

    // 831 obf: bootstrap.bmw._hat
    method_1678(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_1920;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1678() as unknown[], this.field_1920, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 831 obf: bootstrap.bmw.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_185(this.rotation, arg0);
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._hau
    method_1829(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._haw
    method_1892(arg0: number): void {
        quat4.method_605(field_5541, arg0, this.rotation);
        this.method_1881();
    }

    // 831 obf: bootstrap.bmw._hay
    method_945(arg0: number[] | Float32Array<ArrayBufferLike>): Float32Array<ArrayBufferLike> | number[] {
        return quat4.set(this.rotation, arg0);
    }

    // 831 obf: bootstrap.bmw._hba
    method_1893(): number {
        const var1 = this.method_1883();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_368(var1, field_5542, field_5540);
        const var5 = Math.atan2(field_5540[2], field_5540[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 831 obf: bootstrap.bmw._hbb
    method_1883(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_382(this.rotation, this.field_1920, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_185(this.parent.method_1883(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 831 obf: bootstrap.bmw._hbc
    method_1894(arg0: number[]): void {
        const var1 = this.method_1821();
        if (var1 !== undefined) {
            var1.method_996(field_5540);
            this.field_2329 = arg0[2] * field_5540[0] + arg0[6] * field_5540[1] + arg0[10] * field_5540[2] + arg0[14];
        } else {
            vec3.set(this.method_1678(), field_5540);
            this.field_2329 = arg0[2] * field_5540[0] + arg0[6] * field_5540[1] + arg0[10] * field_5540[2] + arg0[14];
        }
    }

    // 831 obf: bootstrap.bmw._hbd
    method_1885(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_1497 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_1007: () => void;
                        method_994: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_1497);
            } else {
                (
                    this.worldAABB.method_992 as ((arg0: {
                        method_1007: () => void;
                        method_994: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_992
                )(this.field_1497);
            }
            this.worldAABB.transform(this.method_1883());
        }
        this.aabbUpdated = true;
    }

    // 831 obf: bootstrap.bmw._hbe
    method_1882(arg0: unknown): undefined {
        if (this.field_1497 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1882(true);
                }
                const var3 = var2.method_1024();
                if (var3 !== undefined) {
                    var2.method_375(field_5540);
                    var3.translate(field_5540);
                    this.field_1497.method_994(var3);
                    var3.translate((vec3.method_186 as ((arg0: typeof field_5540) => number[]) & typeof vec3.method_186)(field_5540));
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
