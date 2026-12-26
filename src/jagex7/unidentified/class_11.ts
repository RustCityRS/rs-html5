import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 780 obf: bootstrap.bcf.a
// 780 obf: bootstrap.bcf
export class class_11 {
    private constructor() {}

    // 780 obf: bootstrap.bcf._nlx
    static method_472(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            throw new Error('1252 ');
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            throw new Error('1253 ');
        }
        return new Worker(GameShell.method_470().method_408() + 'i.js');
    }
}
