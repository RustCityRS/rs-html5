import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 854 obf: bootstrap.bxc.a
// 854 obf: bootstrap.bxc
export class class_71 {
    private constructor() {}

    // 854 obf: bootstrap.bxc._ofy
    static method_1225(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            throw new Error('1653 ');
        }
        {
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
                throw new Error('1654 ');
            }
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
                throw new Error('1655 ');
            }
            return new Worker(GameShell.method_1219().method_1186() + 'h.js?1441211939247');
        }
    }
}
