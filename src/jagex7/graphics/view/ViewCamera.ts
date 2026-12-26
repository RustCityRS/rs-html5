import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 855 obf: bootstrap.ia
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_229: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_1631: (arg0: Float32Array | number[]) => void;

    override readonly method_1512;

    override readonly method_1513;

    override readonly getViewMatrix;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => unknown;

    readonly method_1632: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_1633: (arg0: number) => void;

    // 855 obf: bootstrap.ia.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_316();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_782(var3);

        const method_7813 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7813;
        const method_7814 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7814;
        const method_7815 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_229 = method_7815;
        const method_7816 = (arg0: Float32Array): void => {
            quat4.method_326(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7816;
        const method_7817 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7817;
        const method_7818 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_1631 = method_7818;
        const method_7819 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_322(quat4.method_783(var3, var4), var7, arg0);
        };
        this.method_1512 = method_7819;
        const method_7820 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_1513 = method_7820;

        // 855 obf: bootstrap.ia._kuc
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_319(quat4.method_783(var3, var4), arg0);
            mat4.method_316(var5);
            mat4.translate(var5, var2);

            mat4.method_326(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 855 obf: bootstrap.ia._ksv
        this.getFieldOfView = (): number => {
            return 90;
        };
        this.getAspectRatio = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 855 obf: bootstrap.ia._ksx
        this.getNear = () => {
            return var16;
        };

        // 855 obf: bootstrap.ia._ksz
        this.method_1632 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 855 obf: bootstrap.ia._ktb
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 855 obf: bootstrap.ia._uvg
        this.method_1633 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
