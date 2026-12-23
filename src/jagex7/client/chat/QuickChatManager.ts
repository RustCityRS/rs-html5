// 858 bootstrap.bfj (module 796)
import type { ConfigProvider } from '../config/ConfigProvider';
import { SortUtils } from '../../core/utils/SortUtils';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';

const MAX_RESULTS = 50;

export class QuickChatManager {
    private static configProvider: typeof ConfigProvider;
    private static results: number[] | undefined;
    private static resultIndex = 0;

    static init(provider: typeof ConfigProvider): void {
        QuickChatManager.configProvider = provider;
    }

    static findNext(): number {
        const results = QuickChatManager.results;
        if (results === undefined || QuickChatManager.resultIndex >= results.length) {
            return -1;
        }
        return results[QuickChatManager.resultIndex++];
    }

    static restartSearch(): void {
        QuickChatManager.resultIndex = 0;
    }

    static getResultCount(): number {
        return QuickChatManager.results?.length ?? -1;
    }

    static find(query: string, global: boolean): void {
        const search = query.toLowerCase();
        const ids: number[] = [];
        const names: string[] = [];
        const phrases = QuickChatManager.configProvider.getChatPhraseTypeList();
        const start = global ? phrases.localCount : 0;
        const end = global ? start + phrases.globalCount : phrases.localCount;
        for (let index = start; index < end; index++) {
            const phrase = phrases.searchIndex[index];
            if (!phrase.searchable || !phrase.text.toLowerCase().includes(search)) {
                continue;
            }
            if (ids.length >= MAX_RESULTS) {
                QuickChatManager.results = undefined;
                QuickChatManager.resultIndex = 0;
                return;
            }
            ids.push(phrase.id);
            names.push(phrase.text);
        }
        SortUtils.member1787((left, right) => left.localeCompare(right), names, ids);
        QuickChatManager.results = ids;
        QuickChatManager.resultIndex = 0;
    }

    static decodeCommand(command: QuickChatDynamicCommand, params: Uint16Array, value: number): string | null | undefined {
        if (
            command === QuickChatDynamicCommand.LISTDIALOG ||
            command === QuickChatDynamicCommand.ENUM_STRING ||
            command === QuickChatDynamicCommand.ENUM_STRING_CLAN ||
            command === QuickChatDynamicCommand.ENUM_STRING_STATBASE
        ) {
            const type = QuickChatManager.configProvider.getConfigType(Js5ConfigGroup.ENUMTYPE.groupId, params[0]);
            return type === null ? null : type.getOutputString(value);
        } else if (command === QuickChatDynamicCommand.OBJDIALOG || command === QuickChatDynamicCommand.OBJTRADEDIALOG) {
            const obj = QuickChatManager.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, value);
            return obj === null ? null : obj.getName();
        }
    }
}
