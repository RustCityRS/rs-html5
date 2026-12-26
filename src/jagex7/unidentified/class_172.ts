import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 783 obf: bootstrap.zh.a
// 783 obf: bootstrap.zh
export class class_172 {
    private constructor() {}

    // 783 obf: bootstrap.zh._nln
    static method_551(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            throw new Error('1536 ');
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            throw new Error('1537 ');
        }
        return new Worker(GameShell.method_382().method_348() + 'h.js');
    }
}
