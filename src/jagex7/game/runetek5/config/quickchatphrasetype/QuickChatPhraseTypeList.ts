// 858 bootstrap.bg (module 671)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { QuickChatManager } from '../../../../client/chat/QuickChatManager';
import type { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { GLOBAL_PHRASE_BASE, QuickChatPhraseType } from './QuickChatPhraseType';

const PHRASE_GROUP = 1;
const PRELOAD_BATCH_SIZE = 100;

interface SearchEntry {
    id: number;
    text: string;
    searchable: boolean;
}

export class QuickChatPhraseTypeList {
    readonly localCount: number;
    readonly globalCount: number;

    searchIndex: SearchEntry[] | undefined;

    private preloadIndex = 0;

    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly quickChatManager: typeof QuickChatManager;
    private readonly types = new LRUCache<QuickChatPhraseType>({ cacheSize: 512 });

    constructor(resources: typeof Js5ResourceProvider, quickChatManager: typeof QuickChatManager) {
        this.js5ResourceProvider = resources;
        this.quickChatManager = quickChatManager;
        this.localCount = this.js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(PHRASE_GROUP);
        this.globalCount = this.js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(PHRASE_GROUP);
    }

    getCapacity(): number {
        return this.localCount;
    }

    isSearchReady(): boolean {
        return this.preloadIndex >= this.localCount + this.globalCount && this.localCount !== 0 && this.globalCount !== 0;
    }

    preloadSearchIndex(): void {
        const total = this.localCount + this.globalCount;
        if (this.searchIndex === undefined) {
            this.searchIndex = new Array<SearchEntry>(total);
        }
        if (this.preloadIndex === total) {
            return;
        }
        for (let i = 0; i < PRELOAD_BATCH_SIZE && this.preloadIndex <= total; i++) {
            const id = this.preloadIndex < this.localCount ? this.preloadIndex : this.preloadIndex - this.localCount + GLOBAL_PHRASE_BASE;
            const phrase = this.list(id);
            if (phrase === null) {
                return;
            }
            if (phrase !== undefined) {
                this.searchIndex[this.preloadIndex] = { id: phrase.myID, text: phrase.getTextDisplay(), searchable: phrase.searchable };
            }
            this.preloadIndex++;
        }
    }

    getDynamicText(command: QuickChatDynamicCommand, params: Uint16Array, value: number): string | null {
        const text = this.quickChatManager.decodeCommand(command, params, value);
        return text === undefined ? value.toString() : text;
    }

    resetCache(): void {
        this.types.reset();
    }

    cleanCache(count: number): void {
        this.types.clean(count * 10);
    }

    list(id: number): QuickChatPhraseType | null {
        const cached = this.types.find(id);
        if (cached !== null) {
            return cached;
        }
        const global = id >= GLOBAL_PHRASE_BASE;
        const archive = global ? Js5Archive.JS5_QUICKCHAT_GLOBAL : Js5Archive.JS5_QUICKCHAT;
        const fileId = global ? id & (GLOBAL_PHRASE_BASE - 1) : id;
        const file = this.js5ResourceProvider.getFile(archive, PHRASE_GROUP, fileId, Js5FetchPriority.SHARED);
        if (file === null) {
            return null;
        }
        const phrase = new QuickChatPhraseType(id, this);
        if (file !== undefined) {
            phrase.decode(file);
            phrase.postDecode();
        }
        this.types.put(phrase, 1, id);
        return phrase;
    }
}
