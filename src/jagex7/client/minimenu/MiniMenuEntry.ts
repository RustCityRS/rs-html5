// 858 bootstrap.bfo (module 662)
import type { MenuAction } from './MiniMenuAction';
import { MiniMenuActionType } from './MiniMenuActionType';

interface MenuEntryOptions {
    option: string;
    opbase: string | null;
    optype: MenuAction;
    opcursor: number;
    member9733?: MenuAction;
    member9710: number;
    member9711: number;
    member9712: number;
    member9713: number;
    member9714: boolean;
    otherLevel: boolean;
    member9715: number;
    member9716: boolean;
    member9717: number[] | null;
}

export class MiniMenuEntry {
    private readonly opBase: string | null;
    private readonly opText: string | null;

    private action: MenuAction | null;

    private readonly cursor: number;
    private readonly k: number;
    private readonly param0: number;
    private readonly param1: number;
    private readonly param2: number;
    private readonly enabled: boolean;
    private readonly otherLevel: boolean;
    private readonly groupId: number;
    private readonly forceSeparate: boolean;

    private suffix: string | null = null;
    private icons: number[] | null;

    readonly opbase: string;
    readonly option: string;

    prev?: MiniMenuEntry;
    next?: MiniMenuEntry;

    constructor(options: MenuEntryOptions) {
        this.opBase = options.opbase;
        this.opbase = this.opBase;
        this.opText = options.option;
        this.option = this.opText;
        this.action = options.optype;
        this.cursor = options.opcursor;
        this.k = options.member9710;
        this.param0 = options.member9711;
        this.param1 = options.member9712;
        this.param2 = options.member9713;
        this.enabled = options.member9714;
        this.otherLevel = options.otherLevel;
        this.groupId = options.member9715;
        this.forceSeparate = options.member9716;
        this.icons = options.member9717;
    }

    member9422() {
        return this.opBase;
    }

    member9421() {
        return this.opText;
    }

    member9697() {
        return this.action;
    }

    member9700(v: MenuAction) {
        this.action = v;
    }

    member9148() {
        return this.cursor;
    }

    member9414() {
        return this.param0;
    }

    member9412() {
        return this.param1;
    }

    member9413() {
        return this.param2;
    }

    member9683() {
        return this.enabled;
    }

    member9688() {
        return this.otherLevel;
    }

    member9701() {
        return this.groupId;
    }

    member9702() {
        return this.forceSeparate;
    }

    member9423() {
        return this.suffix;
    }

    member9703(v: string) {
        this.suffix = v;
    }

    member9704(v: number) {
        if (this.icons === null) {
            this.icons = [v];
            return;
        }
        this.icons.push(v);
    }

    member9684() {
        return this.icons;
    }

    member9705(x: number[] | null) {
        if (this.icons === null && x === null) {
            return true;
        }
        if (this.icons === null || x === null) {
            return false;
        }
        if (this.icons.length !== x.length) {
            return false;
        }
        for (let v = 0; v < this.icons.length; v++) {
            if (this.icons[v] !== x[v]) {
                return false;
            }
        }
        return true;
    }

    member3608() {
        let v = this.opText;
        if (this.opBase !== null && this.opBase.length > 0) {
            v = v.concat(' ', this.opBase);
        }
        if (this.suffix !== null && this.suffix.length > 0) {
            v = v.concat(' ', this.suffix);
        }
        return v;
    }

    member2776() {
        const v = this.action.type;
        if (v !== undefined) {
            return v;
        } else {
            return MiniMenuActionType.member9051;
        }
    }
}
