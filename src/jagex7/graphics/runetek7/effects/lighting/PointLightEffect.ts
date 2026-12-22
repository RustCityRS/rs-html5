// 858 f.eak, g.fva, bootstrap.bzz (module 115)
import { PointLightConstants } from '../../lighting/PointLightConstants';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
export function PointLightEffect(d) {
    let g = null;
    let rt7Core;
    const e = new Float32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW * 4);
    const c = new Int32Array(PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
    let h = undefined;
    if (d.rt7Core !== undefined) {
        g = Effect({
            member526: EffectId.POINTLIGHT
        });
        rt7Core = d.rt7Core;
    } else {
        throw new Error('1182 ');
    }
    let b = undefined;
    g.disableInner = function () {
        g.clearInner();
    };
    g.clearInner = function () {
        i();
    };
    g.member583 = function () {
        i();
    };
    g.member987 = function () {
        return b;
    };
    g.member988 = function () {
        if (b === undefined) {
            return 0;
        } else {
            return b.member989();
        }
    };
    g.member990 = function (k) {
        if (b === k) {
            return;
        }
        b = k;
        if (b !== undefined && b.member989() > PointLightConstants.MAX_POINTLIGHTS_PER_DRAW) {
            throw new Error('1183 ' + b.member989() + '1183 ' + PointLightConstants.MAX_POINTLIGHTS_PER_DRAW);
        }
        h = undefined;
    };
    g.member991 = function () {
        b = undefined;
    };
    var i = g.member991;
    g.bind = function (o) {
        if (h === o) {
            return;
        }
        if (b !== undefined) {
            const recents = b.getRecents();
            const k = b.member989();
            for (let n = 0; n < k; n++) {
                const q = recents[n];
                const worldPosition = q.getWorldPosition();
                e[4 * n + 0] = worldPosition[0];
                e[4 * n + 1] = worldPosition[1];
                e[4 * n + 2] = worldPosition[2];
                e[4 * n + 3] = 1 / q.getRadius();
                c[n] = q.getRGB();
            }
            o.setUniform(ShaderElement.uPointLightPositions, e);
            o.setUniform(ShaderElement.uPointLightColours, c);
            o.setUniform(ShaderElement.uPointLightCount, k);
        } else {
            o.setUniform(ShaderElement.uPointLightCount, 0);
        }
        h = o;
    };
    d = undefined;
    return g;
}
