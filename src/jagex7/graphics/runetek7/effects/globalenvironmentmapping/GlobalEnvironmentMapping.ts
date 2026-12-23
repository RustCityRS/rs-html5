// 858 f.dww, g.few, bootstrap.bgr (module 119)
import type { TextureCube } from '../../../../hal/render/textures/TextureCube';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../../RT7Core';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

export class GlobalEnvironmentMapping extends Effect {
    private readonly gl: typeof RT7Core;

    private d: TextureCube | undefined;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.member501
        });
        this.gl = options.rt7Core;
    }

    clearInner() {
        this.d = undefined;
    }

    member583() {}

    member1005(g: TextureCube | undefined) {
        if (this.d !== undefined) {
            this.d.decRefCount();
        }
        this.d = g;
        if (this.d !== undefined) {
            this.d.incRefCount();
        }
    }

    bind(g: GLProgram) {
        let h: number;

        if (this.isEnabled() && this.d !== undefined) {
            h = this.gl.bindTexture(TextureUnits.member501, this.d.getTextureId(), this.gl.gl.TEXTURE_CUBE_MAP);
            g.setUniform(ShaderElement.member188, h);
        } else {
            h = this.gl.bindTexture(TextureUnits.member501, undefined, this.gl.gl.TEXTURE_CUBE_MAP);
            g.setUniform(ShaderElement.member188, h);
        }
    }
}
