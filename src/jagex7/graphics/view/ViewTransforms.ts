// 858 bootstrap.bny (module 277)
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';
import { EffectType } from '../runetek7/effects/EffectType';
export class ViewTransforms {
    version: number = 0;
    declare projectionMatrix: any;
    declare viewMatrix: any;
    declare member3435: any;
    declare cameraPosition: any;
    constructor(projectionMatrix, viewMatrix, b, cameraPosition) {
        this.projectionMatrix = projectionMatrix;
        this.viewMatrix = viewMatrix;
        this.member3435 = b;
        this.cameraPosition = cameraPosition;
    }
    member3437() {
        this.version += 1;
    }
    member1631(c) {
        if (c.member441 === this && c.member3438 === this.version) {
            return;
        }
        c.member469(ShaderElement.uProjectionMatrix, this.projectionMatrix);
        c.member469(ShaderElement.uViewMatrix, this.viewMatrix);
        switch (c.getID()) {
            case ShaderType.TERRAIN.id:
            case ShaderType.WATER.id:
            case ShaderType.SKYBOX.id:
                var b = c.getEffectList();
                if (
                    !b.isEnabled(EffectType.member117) &&
                    !b.isEnabled(EffectType.member110) &&
                    !b.isEnabled(EffectType.member96) &&
                    b.isEnabled(EffectType.LIGHT_SCATTERING)
                ) {
                    c.member469(ShaderElement.uCameraPosition, this.cameraPosition);
                }
                break;
            case ShaderType.MODEL_GEOMETRY.id:
                var b = c.getEffectList();
                if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
                    c.member469(ShaderElement.uCameraPosition, this.cameraPosition);
                    if (b.isEnabled(EffectType.SPECULAR_LIGHTING) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                        c.member469(ShaderElement.member227, this.member3435);
                    }
                }
                break;
            default:
                break;
        }
        c.member441 = this;
        c.member3438 = this.version;
    }
}
