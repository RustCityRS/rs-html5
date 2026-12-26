import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 783 obf: bootstrap.si
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_745: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_746: (arg0: Float32Array | number[]) => void;

    override readonly method_741;

    override readonly method_742;

    override readonly getViewMatrix;

    override readonly method_743;

    override readonly method_744;

    readonly getNear: () => unknown;

    readonly method_747: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_748: (arg0: number) => void;

    // 783 obf: bootstrap.si.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_590();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_627(var3);

        const method_7415 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7415;
        const method_7416 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7416;
        const method_7417 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_745 = method_7417;
        const method_7418 = (arg0: Float32Array): void => {
            quat4.method_598(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7418;
        const method_7419 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7419;
        const method_7420 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_746 = method_7420;
        const method_7421 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_594(quat4.method_628(var3, var4), var7, arg0);
        };
        this.method_741 = method_7421;
        const method_7422 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_742 = method_7422;

        // 783 obf: bootstrap.si._khd
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_592(quat4.method_628(var3, var4), arg0);
            mat4.method_590(var5);
            mat4.translate(var5, var2);

            mat4.method_598(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 783 obf: bootstrap.si._kfx
        this.method_743 = (): number => {
            return 90;
        };
        this.method_744 = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 783 obf: bootstrap.si._kga
        this.getNear = () => {
            return var16;
        };

        // 783 obf: bootstrap.si._kgc
        this.method_747 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 783 obf: bootstrap.si._kgd
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 783 obf: bootstrap.si._tim
        this.method_748 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
