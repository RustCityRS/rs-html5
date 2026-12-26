import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 831 obf: bootstrap.bf
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_942: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_1412: (arg0: Float32Array | number[]) => void;

    override readonly method_1277;

    override readonly method_1278;

    override readonly getViewMatrix;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => unknown;

    readonly method_1413: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_1414: (arg0: number) => void;

    // 831 obf: bootstrap.bf.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_168();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_606(var3);

        const method_7771 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7771;
        const method_7772 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7772;
        const method_7773 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_942 = method_7773;
        const method_7774 = (arg0: Float32Array): void => {
            quat4.method_185(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7774;
        const method_7775 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7775;
        const method_7776 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_1412 = method_7776;
        const method_7777 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_368(quat4.method_607(var3, var4), var7, arg0);
        };
        this.method_1277 = method_7777;
        const method_7778 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_1278 = method_7778;

        // 831 obf: bootstrap.bf._kvg
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_366(quat4.method_607(var3, var4), arg0);
            mat4.method_168(var5);
            mat4.translate(var5, var2);

            mat4.method_185(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 831 obf: bootstrap.bf._kub
        this.getFieldOfView = (): number => {
            return 90;
        };
        this.getAspectRatio = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 831 obf: bootstrap.bf._kue
        this.getNear = () => {
            return var16;
        };

        // 831 obf: bootstrap.bf._kuf
        this.method_1413 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 831 obf: bootstrap.bf._kug
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 831 obf: bootstrap.bf._usp
        this.method_1414 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
