import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 822 obf: bootstrap.bpq.a
// 822 obf: bootstrap.bpq
export class class_47 {
    private constructor() {}

    // 822 obf: bootstrap.bpq._oao
    static method_1457(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsSupported: () => unknown }).isWebSocketsSupported()) {
            throw new Error('1385 ');
        }
        {
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
                throw new Error('1386 ');
            }
            if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
                throw new Error('1387 ');
            }
            return new Worker(GameShell.method_1013().method_970() + 'i.js?1410195012807');
        }
    }
}
