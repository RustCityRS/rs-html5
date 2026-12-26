import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 780 obf: bootstrap.bvj
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_842: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_1311: (arg0: Float32Array | number[]) => void;

    override readonly method_1307;

    override readonly method_1308;

    override readonly getViewMatrix;

    override readonly method_1309;

    override readonly method_1310;

    // 780 obf: bootstrap.bvj.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_22();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_958(var3);

        const method_7532 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7532;
        const method_7533 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7533;
        const method_7534 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_842 = method_7534;
        const method_7535 = (arg0: Float32Array): void => {
            quat4.method_24(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7535;
        const method_7536 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7536;
        const method_7537 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_1311 = method_7537;
        const method_7538 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_38(quat4.method_959(var3, var4), var7, arg0);
        };
        this.method_1307 = method_7538;
        const method_7539 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_1308 = method_7539;

        // 780 obf: bootstrap.bvj._khm
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_37(quat4.method_959(var3, var4), arg0);
            mat4.method_22(var5);
            mat4.translate(var5, var2);

            mat4.method_24(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 780 obf: bootstrap.bvj._kgd
        this.method_1309 = (): number => {
            return 90;
        };
        this.method_1310 = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
    }
}
