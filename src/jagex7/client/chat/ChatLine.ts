// 858 bootstrap.qb (module 226)
import type { ChatCrownType } from '../../game/shared/framework/chat/ChatCrownType';

interface ChatLineData {
    id: number;
    gameCycle: number;
    time: number;
    type: number;
    flags: number;
    name: string;
    nameUnfiltered: string;
    nameSimple: string;
    clanName: string | undefined;
    phraseId: number | undefined;
    message: string;
    crown: ChatCrownType | null | undefined;
}

export class ChatLine {
    prev?: ChatLine;
    next?: ChatLine;

    private id: number;
    private gameCycle: number;
    private time: number;
    private type: number;
    private flags: number;
    private name: string;
    private nameUnfiltered: string;
    private nameSimple: string;
    private clanName: string | undefined;
    private phraseId: number | undefined;
    private message: string;
    private crown: ChatCrownType | null | undefined;

    constructor(data: ChatLineData) {
        this.set(data);
    }

    getID(): number {
        return this.id;
    }

    getGameCycle(): number {
        return this.gameCycle;
    }

    getTime(): number {
        return this.time;
    }

    getType(): number {
        return this.type;
    }

    getFlags(): number {
        return this.flags;
    }

    getName(): string {
        return this.name;
    }

    getNameUnfiltered(): string {
        return this.nameUnfiltered;
    }

    getNameSimple(): string {
        return this.nameSimple;
    }

    getClanName(): string | undefined {
        return this.clanName;
    }

    getPhraseId(): number | undefined {
        return this.phraseId;
    }

    getMessage(): string {
        return this.message;
    }

    getCrown(): ChatCrownType | null | undefined {
        return this.crown;
    }

    set(data: ChatLineData): void {
        this.id = data.id;
        this.gameCycle = data.gameCycle;
        this.time = data.time;
        this.type = data.type;
        this.flags = data.flags;
        this.name = data.name;
        this.nameUnfiltered = data.nameUnfiltered;
        this.nameSimple = data.nameSimple;
        this.clanName = data.clanName;
        this.phraseId = data.phraseId;
        this.message = data.message;
        this.crown = data.crown;
    }
}
