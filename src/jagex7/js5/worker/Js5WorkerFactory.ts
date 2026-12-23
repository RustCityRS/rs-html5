// 858 bootstrap.bim (module 340)
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { createClientWorker } from '../../../host/ClientWorker';

export class Js5WorkerFactory {
    static member3900() {
        if (!WebGLSupportQuery.isWebSocketsSupported()) {
            throw new Error('1517 ');
        }
        if (!WebGLSupportQuery.isWebWorkersSupported()) {
            throw new Error('1518 ');
        }
        if (!WebGLSupportQuery.isWebSocketsOnWebWorkersSupported()) {
            throw new Error('1519 ');
        }
        return createClientWorker('Js5Worker');
    }
}
