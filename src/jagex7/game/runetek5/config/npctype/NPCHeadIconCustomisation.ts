// 858 bootstrap.hr (module 521)
import type { NPCType } from './NPCType';

const HEAD_ICON_SLOTS = 8;

// null leaves a slot pending until the NPC type arrives. -1 clears the slot.
type IconSlots = Array<number | null>;
interface HeadIconOptions {
    headIconIDs?: IconSlots;
    headIconSubIDs?: IconSlots;
    npcType?: NPCType;
    pending?: boolean;
}

export class NPCHeadIconCustomisation {
    private ids: IconSlots;
    private subIDs: IconSlots;
    private pending: boolean = false;

    constructor(options: HeadIconOptions) {
        if (options.headIconIDs !== undefined && options.headIconSubIDs !== undefined) {
            this.ids = options.headIconIDs;
            this.subIDs = options.headIconSubIDs;
        } else if (options.npcType !== undefined) {
            const defaults = options.npcType.getHeadIconIDs();
            const count = defaults?.length ?? 0;
            this.ids = defaults?.slice() ?? [];
            this.subIDs = options.npcType.getHeadIconSubIDs()?.slice() ?? [];
            for (let slot = count; slot < HEAD_ICON_SLOTS; slot++) {
                this.ids[slot] = this.subIDs[slot] = -1;
            }
        } else if (options.pending) {
            this.ids = new Array(HEAD_ICON_SLOTS).fill(null);
            this.subIDs = new Array(HEAD_ICON_SLOTS).fill(null);
            this.pending = true;
        } else {
            throw new Error('1581 ');
        }
    }

    getHeadIconIDs() {
        return this.ids;
    }

    getHeadIconSubIDs() {
        return this.subIDs;
    }

    isPending() {
        return this.pending;
    }

    setIcon(slot: number, id: number, subID: number) {
        this.ids[slot] = id;
        this.subIDs[slot] = subID;
    }

    setIcons(newIDs: IconSlots, newSubIDs: IconSlots) {
        if (this.pending) {
            this.merge(newIDs, newSubIDs);
        } else {
            this.ids = newIDs;
            this.subIDs = newSubIDs;
        }
    }

    applyNPCType(npc: NPCType) {
        const defaults = npc.getHeadIconIDs();
        if (defaults != null) {
            this.merge(defaults.slice(), npc.getHeadIconSubIDs().slice());
        } else if (this.pending) {
            for (let slot = 0; slot < this.ids.length; slot++) {
                if (this.ids[slot] === null) {
                    this.ids[slot] = this.subIDs[slot] = -1;
                }
            }
            this.pending = false;
        }
    }

    private merge(defaultIDs: IconSlots, defaultSubIDs: IconSlots): void {
        const count = Math.min(this.ids.length, defaultIDs.length);
        for (let slot = 0; slot < count; slot++) {
            if (this.ids[slot] !== null) {
                defaultIDs[slot] = this.ids[slot];
                defaultSubIDs[slot] = this.subIDs[slot];
            }
        }
        this.ids = defaultIDs;
        this.subIDs = defaultSubIDs;
        this.pending = false;
    }
}
