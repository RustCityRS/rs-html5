// 858 bootstrap.cn (module 355)
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
export class SoundManager {
    static member3986() {
        return a;
    }
    static member3987(d) {
        a = WebAudioRenderer({
            member3359: d
        });
        const c = a.member3345();
        return c;
    }
    static member3355() {
        if (a !== undefined) {
            a.member3355();
        }
    }
    static member3357(d, c) {
        if (a !== undefined) {
            a.member3357(d, c);
        }
    }
    static shutdown() {
        a?.member497();
        a = undefined;
    }
    static addBuss(g, c, e, d?: any) {
        a.member3346().addBuss(g, c, e, d);
    }
    static member3275(c) {
        return a.member3346().member3275(c);
    }
    static member3989(c) {}
    static member3990(c) {}
    static member3991(c, e, d, h, g) {
        if (g) {
            return StreamingSoundResource(c, e, d, a, h);
        }
        return BufferedSoundResource(c, e, d, a, h);
    }
    static toRotationMat4() {
        return a.toRotationMat4();
    }
    static member3992(e, h) {
        if (a === undefined) {
            return false;
        }
        if (e == h) {
            return true;
        }
        const g = a.member3346().member3275(e);
        const d = a.member3346().member3275(h);
        let c = g;
        while (c != null) {
            c = c.member3262();
            if (c == d) {
                return true;
            }
            if (c == g) {
                return false;
            }
        }
        c = d;
        while (c != null) {
            c = c.member3262();
            if (c == g) {
                return true;
            }
            if (c == d) {
                return false;
            }
        }
        return false;
    }
}
var a = undefined;
