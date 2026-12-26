import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { CameraEffectType } from './CameraEffectType';
import { ShakeMode } from './ShakeMode';

// 858 obf: bootstrap.bbh.a
// 858 obf: bootstrap.bbh
export class OldShake {
    readonly #field_1;
    readonly #field_2;
    readonly #field_3;
    readonly #field_4;
    readonly #field_5;
    readonly #field_6: number;
    readonly #field_7: number;
    readonly #field_8: number;
    readonly #field_9: number;
    #field_10: number;
    readonly #field_11: number;

    // 858 obf: bootstrap.bbh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cin
        field_938: number;
        // 858 obf: bootstrap._doi
        field_1399: number;
        // 858 obf: bootstrap._doj
        field_1964: number;
        // 858 obf: bootstrap.position
        position: number;
        // 858 obf: bootstrap.random
        random: number;
    }) {
        this.#field_1 = [0, 0, 1];
        this.#field_2 = vec3.create();
        this.#field_3 = vec3.create();
        this.#field_4 = mat4.create();
        this.#field_5 = CameraEffectType.LEGACY_SHAKE;
        if (arg0.field_938 === undefined || arg0.field_1399 === undefined || arg0.field_1964 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1330 ');
        }
        this.#field_6 = arg0.field_938;
        if (arg0.field_938 === ShakeMode.ROTATE_Z) {
            throw new Error('1329 ');
        }
        this.#field_7 = arg0.field_938;
        this.#field_8 = arg0.field_1399;
        this.#field_9 = arg0.field_1964;
        this.#field_10 = arg0.position;
        this.#field_11 = arg0.random;
    }

    // 858 obf: bootstrap.bbh._dtl
    method_2259(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bbh._dtm
    method_2260(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bbh._jp
    update(arg0: number): void {
        this.#field_10 += arg0 / GameShell.field_916;
    }

    // 858 obf: bootstrap.bbh.apply
    apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        let var1_2: number | undefined = undefined;

        let var2_2 = Math.sin(this.#field_10 * (this.#field_9 / 100)) * this.#field_8;
        var2_2 += Math.random() * (this.#field_11 * 2 + 1) - this.#field_11;
        const selector = this.#field_7;
        if (selector === ShakeMode.TRANSLATE_X) {
            this.#field_2[0] = var2_2;
            this.#field_2[1] = 0;
            this.#field_2[2] = 0;
            mat4.translate(arg0, this.#field_2);
        } else if (selector === ShakeMode.TRANSLATE_Y) {
            this.#field_2[0] = 0;
            this.#field_2[1] = var2_2;
            this.#field_2[2] = 0;
            mat4.translate(arg0, this.#field_2);
        } else if (selector === ShakeMode.TRANSLATE_Z) {
            this.#field_2[0] = 0;
            this.#field_2[1] = 0;
            this.#field_2[2] = var2_2;
            mat4.translate(arg0, this.#field_2);
        } else if (selector === ShakeMode.LEGACY_ROTATE_Y) {
            var2_2 = AngleConversion.method_1384(var2_2);
            mat4.toRotationMat(arg0, this.#field_4);
            mat4.multiplyVec3(this.#field_4, this.#field_1, this.#field_2);
            vec3.normalize(this.#field_2);
            vec3.set(this.#field_2, this.#field_3);
            this.#field_3[1] = 0;
            vec3.normalize(this.#field_3);
            var1_2 = Math.acos(vec3.dot(this.#field_3, this.#field_2)) - var2_2;
            if (var1_2 < Math.PI / 8) {
                var2_2 -= Math.PI / 8 - var1_2;
            }
            if (var1_2 > (3 * Math.PI) / 8) {
                var2_2 += var1_2 - (3 * Math.PI) / 8;
            }
            mat4.rotateX(arg0, var2_2);
        } else if (selector === ShakeMode.LEGACY_ROTATE_X) {
            var2_2 = AngleConversion.method_1384(var2_2);
            mat4.rotateY(arg0, var2_2);
        }
    }
}
