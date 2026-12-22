// 858 f.eeu, g.evj, bootstrap.hd (module 107)
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
export function WaterExtinctionEffect(d) {
    let g = null;
    let rt7Core;
    let h;
    let e;
    let b;
    let j = false;
    let c = null;
    if (d.rt7Core !== undefined) {
        g = Effect({
            member526: EffectId.member504
        });
        rt7Core = d.rt7Core;
    } else {
        throw new Error('1212 ');
    }
    g.enableInner = function () {
        j = false;
    };
    g.disableInner = function () {
        j = false;
    };
    g.clearInner = function () {
        c = null;
        j = false;
    };
    g.member583 = function () {
        c = null;
        j = false;
    };
    g.member912 = function (k) {
        if (h !== k) {
            h = k;
            j = false;
        }
    };
    g.member913 = function (m, k) {
        if (e !== m || b !== k) {
            e = m;
            b = k;
            j = false;
        }
    };
    g.bind = function (program) {
        if (g.isEnabled()) {
            if (program !== c || !j) {
                rt7Core.gl.uniform3f(
                    program.getUniformLocation(ShaderElement.member210.id),
                    ((h >> 16) & 255) / 255,
                    ((h >> 8) & 255) / 255,
                    (h & 255) / 255
                );
                rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member211.id), e);
                rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member212.id), b);
                c = program;
                j = true;
            }
        } else if (program !== c || !j) {
            rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member211.id), -999999999);
            rt7Core.gl.uniform1f(program.getUniformLocation(ShaderElement.member212.id), -999999999);
            c = program;
            j = true;
        }
    };
    d = undefined;
    return g;
}
