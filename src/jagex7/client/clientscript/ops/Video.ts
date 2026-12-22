// 858 bootstrap.qt (module 636)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';
export class Video {
    static init(c) {
        client = c;
    }
}
let client;
ClientScriptOpCode._video_advert_force_remove.execute = function (state) {
    try {
        JavascriptFunction.member9501(JavascriptFunction.member9495);
    } catch (d) {}
};
ClientScriptOpCode._video_advert_has_finished.execute = function (state) {
    let c = true;
    try {
        const g = JavascriptFunction.member9501(JavascriptFunction.member9497);
        if (g !== undefined) {
            c = g;
        }
    } catch (e) {}
    state.intStack[state.intStackPointer++] = c ? 1 : 0;
};
ClientScriptOpCode._video_advert_allow_skip.execute = function (state) {
    try {
        JavascriptFunction.member9501(JavascriptFunction.member9496);
    } catch (d) {}
};
ClientScriptOpCode._video_advert_play.execute = function (state) {
    let c = false;
    try {
        const g = JavascriptFunction.member9501(JavascriptFunction.member9494, [
            client.getUserDetails().member8060(),
            client.getUserDetails().getGender() === 1,
            state.intStack[--state.intStackPointer]
        ]);
        if (g !== undefined) {
            c = g;
        }
    } catch (e) {}
    state.intStack[state.intStackPointer++] = c ? 1 : 0;
};
