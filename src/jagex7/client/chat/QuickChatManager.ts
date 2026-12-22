// 858 bootstrap.bfj (module 796)
import { SortUtils } from '../../core/utils/SortUtils';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
export class QuickChatManager {
    static init(g) {
        d = g;
    }
    static member9632() {
        if (b === undefined) {
            return -1;
        }
        if (a >= b.length) {
            return -1;
        }
        return b[a++];
    }
    static member9633() {
        a = 0;
    }
    static member9631() {
        if (b === undefined) {
            return -1;
        }
        return b.length;
    }
    static member9630(m, j) {
        m = m.toLowerCase();
        const o = [];
        const s = [];
        const chatPhraseTypeList = d.getChatPhraseTypeList();
        const g = j ? chatPhraseTypeList.member9764() : chatPhraseTypeList.getCapacity();
        const i = j ? chatPhraseTypeList.getCapacity() : 0;
        const n = i + g;
        for (let q = i; q < n; q++) {
            const k = chatPhraseTypeList.member9765(q);
            if (!k.member8605) {
                continue;
            }
            if (k.text.toLowerCase().indexOf(m) === -1) {
                continue;
            }
            if (o.length >= 50) {
                b = undefined;
                a = 0;
                return;
            }
            let h = q;
            if (j) {
                h = q - i + chatPhraseTypeList.member8612();
            }
            o.push(h);
            s.push(k.text);
        }
        SortUtils.member1787(c, s, o);
        b = o;
        a = 0;
    }
    static member8613(k, i, j) {
        if (
            k === QuickChatDynamicCommand.member8584 ||
            k === QuickChatDynamicCommand.member8591 ||
            k === QuickChatDynamicCommand.member8592 ||
            k === QuickChatDynamicCommand.member8596
        ) {
            const configType = d.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, i[0]);
            if (configType === null) {
                return null;
            }
            return configType.member9333(j);
        }
        if (k === QuickChatDynamicCommand.member8588 || k === QuickChatDynamicCommand.member8595) {
            const g = d.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, j);
            if (g === null) {
                return null;
            }
            return g.getName();
        }
        return undefined;
    }
}
var d;
var b;
var a = 0;
var c = function (h, g) {
    return h.localeCompare(g);
};
