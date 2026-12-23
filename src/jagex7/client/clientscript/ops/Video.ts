// 858 bootstrap.qt (module 636)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavascriptFunction } from '../../web/JavascriptFunction';

ClientScriptOpCode._video_advert_force_remove.execute = (state) => {
    try {
        JavascriptFunction.invoke(JavascriptFunction.member9495);
    } catch (d) {}
};
ClientScriptOpCode._video_advert_has_finished.execute = (state) => {
    let c = true;
    try {
        const g = JavascriptFunction.invoke(JavascriptFunction.member9497);
        if (g !== undefined) {
            c = Boolean(g);
        }
    } catch (e) {}
    state.intStack[state.intStackPointer++] = c ? 1 : 0;
};
ClientScriptOpCode._video_advert_allow_skip.execute = (state) => {
    try {
        JavascriptFunction.invoke(JavascriptFunction.member9496);
    } catch (d) {}
};
ClientScriptOpCode._video_advert_play.execute = (state) => {
    let c = false;
    try {
        const g = JavascriptFunction.invoke(JavascriptFunction.member9494, [
            client.getUserDetails().getDateOfBirth(),
            client.getUserDetails().getGender() === 1,
            state.intStack[--state.intStackPointer]
        ]);
        if (g !== undefined) {
            c = Boolean(g);
        }
    } catch (e) {}
    state.intStack[state.intStackPointer++] = c ? 1 : 0;
};
