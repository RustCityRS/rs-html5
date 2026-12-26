import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 855 obf: bootstrap.bgb.a
// 855 obf: bootstrap.bgb
export class class_17 {
    private constructor() {}

    // 855 obf: bootstrap.bgb._ogp
    static method_1571(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            throw new Error('1444 ');
        }
        {
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
                throw new Error('1445 ');
            }
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
                throw new Error('1446 ');
            }
            return new Worker(GameShell.method_307().method_258() + 'i.js?1441641582530');
        }
    }
}
