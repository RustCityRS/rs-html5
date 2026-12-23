// 858 bootstrap.bny (module 277)
import type { EffectList } from '../runetek7/effects/EffectList';
import type { GLProgram } from '../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';
import { EffectType } from '../runetek7/effects/EffectType';

interface ViewProgram extends GLProgram {
    member441: ViewTransforms | undefined;
    member3438?: number;
}

export class ViewTransforms {
    version: number = 0;

    readonly projectionMatrix: Float32Array;
    readonly viewMatrix: Float32Array;
    readonly member3435: Float32Array;
    readonly cameraPosition: Float32Array;

    constructor(projectionMatrix: Float32Array, viewMatrix: Float32Array, cameraDirection: Float32Array, cameraPosition: Float32Array) {
        this.projectionMatrix = projectionMatrix;
        this.viewMatrix = viewMatrix;
        this.member3435 = cameraDirection;
        this.cameraPosition = cameraPosition;
    }

    member3437() {
        this.version += 1;
    }

    member1631(c: ViewProgram) {
        let b: EffectList;

        if (c.member441 === this && c.member3438 === this.version) {
            return;
        }
        c.member469(ShaderElement.uProjectionMatrix, this.projectionMatrix);
        c.member469(ShaderElement.uViewMatrix, this.viewMatrix);
        const viewId = c.getID();
        if (viewId === ShaderType.TERRAIN.id || viewId === ShaderType.WATER.id || viewId === ShaderType.SKYBOX.id) {
            b = c.getEffectList();
            if (
                !b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                !b.isEnabled(EffectType.member96) &&
                b.isEnabled(EffectType.LIGHT_SCATTERING)
            ) {
                c.member469(ShaderElement.uCameraPosition, this.cameraPosition);
            }
        } else if (viewId === ShaderType.MODEL_GEOMETRY.id) {
            b = c.getEffectList();
            if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
                c.member469(ShaderElement.uCameraPosition, this.cameraPosition);
                if (b.isEnabled(EffectType.SPECULAR_LIGHTING) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    c.member469(ShaderElement.member227, this.member3435);
                }
            }
        }
        c.member441 = this;
        c.member3438 = this.version;
    }
}
