import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 854 obf: bootstrap.uq
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_828: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_1240: (arg0: Float32Array | number[]) => void;

    override readonly method_1238;

    override readonly method_1239;

    override readonly getViewMatrix;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => unknown;

    readonly method_1241: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_1242: (arg0: number) => void;

    // 854 obf: bootstrap.uq.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_22();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_706(var3);

        const method_7776 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7776;
        const method_7777 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7777;
        const method_7778 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_828 = method_7778;
        const method_7779 = (arg0: Float32Array): void => {
            quat4.method_24(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7779;
        const method_7780 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7780;
        const method_7781 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_1240 = method_7781;
        const method_7782 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_40(quat4.method_707(var3, var4), var7, arg0);
        };
        this.method_1238 = method_7782;
        const method_7783 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_1239 = method_7783;

        // 854 obf: bootstrap.uq._ktk
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_38(quat4.method_707(var3, var4), arg0);
            mat4.method_22(var5);
            mat4.translate(var5, var2);

            mat4.method_24(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 854 obf: bootstrap.uq._ksc
        this.getFieldOfView = (): number => {
            return 90;
        };
        this.getAspectRatio = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 854 obf: bootstrap.uq._ksf
        this.getNear = () => {
            return var16;
        };

        // 854 obf: bootstrap.uq._ksg
        this.method_1241 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 854 obf: bootstrap.uq._ksh
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 854 obf: bootstrap.uq._uvj
        this.method_1242 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
