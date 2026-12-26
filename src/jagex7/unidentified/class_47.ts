import { GameShell } from '../framework/baseapp/GameShell';
import { WebGLSupportQuery } from '../hal/render/WebGLSupportQuery';

// 789 obf: bootstrap.bjv.a
// 789 obf: bootstrap.bjv
export class class_47 {
    private constructor() {}

    // 789 obf: bootstrap.bjv._nss
    static method_1136(): Worker {
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
            throw new Error('1076 ');
        }
        if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSocketsOnWebWorkersSupported: () => unknown }).isWebSocketsOnWebWorkersSupported()) {
            throw new Error('1077 ');
        }
        return new Worker(GameShell.method_962().method_836() + 'g.js');
    }
}
