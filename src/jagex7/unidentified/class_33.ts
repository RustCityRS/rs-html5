import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 831 obf: bootstrap.bkn.a
// 831 obf: bootstrap.bkn
export class class_33 {
    private constructor() {}

    // 831 obf: bootstrap.bkn._ogm
    static method_1437(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            throw new Error('648 ');
        }
        {
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
                throw new Error('649 ');
            }
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
                throw new Error('650 ');
            }
            return new Worker(GameShell.method_138().method_72() + 'h.js?1417682697636');
        }
    }
}
