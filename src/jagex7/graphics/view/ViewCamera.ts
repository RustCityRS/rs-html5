import { mat4 } from '../../glMatrix/mat4';
import { quat4 } from '../../glMatrix/quat4';
import { vec3 } from '../../glMatrix/vec3';
import { CameraBase } from './CameraBase';

// 789 obf: bootstrap.bkd
export class ViewCamera extends CameraBase {
    readonly translate: (arg0: unknown) => void;

    readonly setPosition: (arg0: Float32Array | number[]) => void;

    readonly method_573: (arg0: unknown) => void;

    readonly rotate: (arg0: Float32Array) => void;

    readonly setOrientation: (arg0: Float32Array) => void;

    readonly method_574: (arg0: Float32Array | number[]) => void;

    override readonly method_563;

    override readonly method_564;

    override readonly getViewMatrix;

    override readonly method_565;

    override readonly method_566;

    readonly getNear: () => unknown;

    readonly method_575: (arg0: unknown) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_576: (arg0: number) => void;

    // 789 obf: bootstrap.bkd.<init>
    constructor(arg0?: unknown) {
        super();
        let var2 = vec3.create();
        let var3 = quat4.create();
        const var4 = quat4.create();
        const var5 = mat4.method_369();
        const var6 = new Float32Array([1, 1, -1]);
        const var7 = new Float32Array([0, 0, 1]);

        quat4.method_568(var3);

        const method_7448 = (arg0: unknown): void => {
            (vec3.add as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(var2, arg0);
        };
        this.translate = method_7448;
        const method_7449 = (arg0: Float32Array | number[]): void => {
            var2 = vec3.set(arg0 as unknown[], var2);
        };
        this.setPosition = method_7449;
        const method_7450 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_573 = method_7450;
        const method_7451 = (arg0: Float32Array): void => {
            quat4.method_371(arg0, var3, var3);
            quat4.normalize(var3);
        };
        this.rotate = method_7451;
        const method_7452 = (arg0: Float32Array): void => {
            var3 = quat4.set(arg0, var3);
        };
        this.setOrientation = method_7452;
        const method_7453 = (arg0: Float32Array | number[]): void => {
            quat4.set(var3, arg0);
        };
        this.method_574 = method_7453;
        const method_7454 = (arg0: Float32Array | Float64Array | number[]): void => {
            quat4.method_414(quat4.method_569(var3, var4), var7, arg0);
        };
        this.method_563 = method_7454;
        const method_7455 = (arg0: unknown): void => {
            (vec3.set as ((arg0_2: typeof var2, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var2, arg0);
        };
        this.method_564 = method_7455;

        // 789 obf: bootstrap.bkd._klg
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_413(quat4.method_569(var3, var4), arg0);
            mat4.method_369(var5);
            mat4.translate(var5, var2);

            mat4.method_371(var5, arg0, arg0);
            mat4.scale(arg0, var6);
            mat4.inverse(arg0);
            arg0;
        };

        // 789 obf: bootstrap.bkd._kjw
        this.method_565 = (): number => {
            return 90;
        };
        this.method_566 = (arg0: number, arg1: number): number => {
            return arg0 / arg1;
        };
        let var16: unknown;

        // 789 obf: bootstrap.bkd._kka
        this.getNear = () => {
            return var16;
        };

        // 789 obf: bootstrap.bkd._kkc
        this.method_575 = (arg0: unknown): void => {
            var16 = arg0;
        };
        let var17: number;

        // 789 obf: bootstrap.bkd._kke
        this.getDistanceForLOD = () => {
            return var17;
        };

        // 789 obf: bootstrap.bkd._ttq
        this.method_576 = (arg0: number): void => {
            var17 = arg0;
        };
    }
}
