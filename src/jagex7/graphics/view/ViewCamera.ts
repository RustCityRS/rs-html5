import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 858 obf: bootstrap.bav
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: Float32Array | number[]) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly getPosition: (arg0: Float32Array | number[]) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_917: (arg0: Float32Array | number[]) => void;

    override readonly method_915;

    override readonly method_916;

    override readonly getViewMatrix;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => unknown;

    readonly method_918: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_919: (arg0: number) => void;

    // 858 obf: bootstrap.bav.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.identity();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.calculateW(var3);

        const method_6443 = (arg0: Float32Array | number[]): void => {
            vec3.add(var2, arg0);
        };
        this.translate = method_6443;
        const method_6444 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0, var2);
        };
        this.setPosition = method_6444;
        const method_6445 = (arg0: Float32Array | number[]): void => {
            vec3.set(var2, arg0);
        };
        this.getPosition = method_6445;
        const method_6446 = (arg0: Float32Array): void => {
            quat4.multiply(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_6446;
        const method_6447 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_6447;
        const method_6448 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_917 = method_6448;
        const method_6449 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.multiplyVec3(quat4.conjugate(var3, var4), var7, arg0);
        };
        this.method_915 = method_6449;
        const method_6450 = (arg0: unknown): void => {
            vec3.set(var2, arg0 as number[] | Float32Array<ArrayBufferLike>);
        };
        this.method_916 = method_6450;

        // 858 obf: bootstrap.bav._ktp
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.toMat4(quat4.conjugate(var3, var4), arg0);
            mat4.identity(var5);
            mat4.translate(var5, var2);

            mat4.multiply(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 858 obf: bootstrap.bav._ksg
        this.getFieldOfView = (): number => {
            return 90;
        };
        this.getAspectRatio = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 858 obf: bootstrap.bav._ksi
        this.getNear = () => {
            return var16;
        };

        // 858 obf: bootstrap.bav._ksk
        this.method_918 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 858 obf: bootstrap.bav._ksm
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 858 obf: bootstrap.bav._uts
        this.method_919 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
