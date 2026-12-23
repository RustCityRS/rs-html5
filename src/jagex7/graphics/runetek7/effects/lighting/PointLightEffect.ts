// 858 f.eak, g.fva, bootstrap.bzz (module 115)
import type { PointLightList } from '../../lighting/PointLightList';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { Effect, type EffectParameters } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';

export class PointLightEffect extends Effect {
    private readonly e = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
    private readonly c = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);

    private h: GLProgram | undefined;
    private b: PointLightList | undefined;

    constructor(options: EffectParameters) {
        super({
            member526: EffectId.POINTLIGHT
        });
    }

    disableInner() {
        this.clearInner();
    }

    clearInner() {
        this.member991();
    }

    member583() {
        this.member991();
    }

    member987() {
        return this.b;
    }

    member988() {
        if (this.b === undefined) {
            return 0;
        } else {
            return this.b.member989();
        }
    }

    member990(k: PointLightList | undefined) {
        if (this.b === k) {
            return;
        }
        this.b = k;
        if (this.b !== undefined && this.b.member989() > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
            throw new Error('1183 ' + this.b.member989() + '1183 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        }
        this.h = undefined;
    }

    member991() {
        this.b = undefined;
    }

    bind(o: GLProgram) {
        if (this.h === o) {
            return;
        }
        if (this.b !== undefined) {
            const recents = this.b.getRecents();
            const k = this.b.member989();
            for (let n = 0; n < k; n++) {
                const q = recents[n];
                const worldPosition = q.getWorldPosition();
                this.e[4 * n + 0] = worldPosition[0];
                this.e[4 * n + 1] = worldPosition[1];
                this.e[4 * n + 2] = worldPosition[2];
                this.e[4 * n + 3] = 1 / q.getRadius();
                this.c[n] = q.getRGB();
            }
            o.setUniform(ShaderElement.uPointLightPositions, this.e);
            o.setUniform(ShaderElement.uPointLightColours, this.c);
            o.setUniform(ShaderElement.uPointLightCount, k);
        } else {
            o.setUniform(ShaderElement.uPointLightCount, 0);
        }
        this.h = o;
    }
}
