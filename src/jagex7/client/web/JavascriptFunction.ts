// 858 bootstrap.bvo (module 627)
import { JavascriptFunctionIDs } from './JavascriptFunctionIDs';

export class JavascriptFunction {
    static member9489: { id: number };
    static SET_LOGGED_IN_STATE_TRUE: { id: number };
    static member9491: { id: number };
    static member9492: { id: number };
    static member9493: { id: number };
    static member9494: { id: number };
    static member9495: { id: number };
    static member9496: { id: number };
    static member9497: { id: number };
    static SOCIAL_NETWORK_LOGIN: { id: number };
    static member9498: { id: number };
    static member9499: { id: number };
    static member9500: { id: number };

    static invoke(callbackId: { id: number }, args: unknown[] = []): unknown {
        const name = '_' + callbackId.id;
        try {
            const callback: unknown = Reflect.get(window, name);
            if (typeof callback === 'function') {
                return Reflect.apply(callback, undefined, args);
            }
        } catch {
            // Host callbacks are optional and can fail independently of the client.
        }
        return null;
    }
}
JavascriptFunction.member9489 = {
    id: JavascriptFunctionIDs.member9312
};
JavascriptFunction.SET_LOGGED_IN_STATE_TRUE = {
    id: JavascriptFunctionIDs.member9313
};
JavascriptFunction.member9491 = {
    id: JavascriptFunctionIDs.member9314
};
JavascriptFunction.member9492 = {
    id: JavascriptFunctionIDs.member9315
};
JavascriptFunction.member9493 = {
    id: JavascriptFunctionIDs.member9316
};
JavascriptFunction.member9494 = {
    id: JavascriptFunctionIDs.member9317
};
JavascriptFunction.member9495 = {
    id: JavascriptFunctionIDs.member9318
};
JavascriptFunction.member9496 = {
    id: JavascriptFunctionIDs.member9319
};
JavascriptFunction.member9497 = {
    id: JavascriptFunctionIDs.member9320
};
JavascriptFunction.SOCIAL_NETWORK_LOGIN = {
    id: JavascriptFunctionIDs.member9321
};
JavascriptFunction.member9498 = {
    id: JavascriptFunctionIDs.member9322
};
JavascriptFunction.member9499 = {
    id: JavascriptFunctionIDs.member9323
};
JavascriptFunction.member9500 = {
    id: JavascriptFunctionIDs.member9324
};
