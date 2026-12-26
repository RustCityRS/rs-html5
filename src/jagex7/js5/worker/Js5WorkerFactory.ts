import { GameShell } from '../../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';

// 858 obf: bootstrap.bim.a
// 858 obf: bootstrap.bim
export class Js5WorkerFactory {
    private constructor() {}

    // 858 obf: bootstrap.bim._ofr
    static method_1027(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            throw new Error('1517 ');
        }
        {
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
                throw new Error('1518 ');
            }
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
                throw new Error('1519 ');
            }
            return new Worker(GameShell.method_874().getWorkerPrefix() + 'h.js?1445359120692');
        }
    }
}
