import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 822 obf: bootstrap.ue
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_347: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_699: (arg0: Float32Array | number[]) => void;

    override readonly method_697;

    override readonly method_698;

    override readonly getViewMatrix;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => unknown;

    readonly method_700: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_701: (arg0: number) => void;

    // 822 obf: bootstrap.ue.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_225();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_547(var3);

        const method_7649 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7649;
        const method_7650 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7650;
        const method_7651 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_347 = method_7651;
        const method_7652 = (arg0: Float32Array): void => {
            quat4.method_227(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7652;
        const method_7653 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7653;
        const method_7654 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_699 = method_7654;
        const method_7655 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_243(quat4.method_548(var3, var4), var7, arg0);
        };
        this.method_697 = method_7655;
        const method_7656 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_698 = method_7656;

        // 822 obf: bootstrap.ue._kpa
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_241(quat4.method_548(var3, var4), arg0);
            mat4.method_225(var5);
            mat4.translate(var5, var2);

            mat4.method_227(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 822 obf: bootstrap.ue._kns
        this.getFieldOfView = (): number => {
            return 90;
        };
        this.getAspectRatio = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 822 obf: bootstrap.ue._knv
        this.getNear = () => {
            return var16;
        };

        // 822 obf: bootstrap.ue._knw
        this.method_700 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 822 obf: bootstrap.ue._kny
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 822 obf: bootstrap.ue._uii
        this.method_701 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
