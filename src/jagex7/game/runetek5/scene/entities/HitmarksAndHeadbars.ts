// 858 bootstrap.bba (module 470)
import type { Client } from '../../../../../Client';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { HitmarkConstants, HitmarkReplaceMode } from '../../config/hitmarktype/HitmarkConstants';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { Headbar, type HeadbarUpdate } from './Headbar';
import { Hitmark } from './Hitmark';

export class HitmarksAndHeadbars {
    readonly hitmarks: (Hitmark | undefined)[];

    private readonly headbars: LinkedList<Headbar>[] = [];
    private readonly maxHeadbars: number;
    private readonly maxQueued: number;

    private nextHitmark = 0;

    constructor(private readonly client: typeof Client) {
        const defaults = client.gameStateManager.getGraphicsDefaults();
        this.hitmarks = new Array(defaults.maxHitmarks);
        this.maxHeadbars = defaults.maxHeadbarsSimultaneous;
        this.maxQueued = defaults.maxHeadbarsQueued;
    }

    addHitmark(id: number, value: number, secondaryId: number, secondaryValue: number, cycle: number, delay: number): void {
        const type = id >= 0 ? this.client.configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, id) : null;
        const duration = id < 0 ? 0 : (type?.duration ?? HitmarkConstants.DEFAULT_DURATION);
        const slot = this.findHitmarkSlot(cycle, value, type?.replaceMode ?? HitmarkReplaceMode.NONE);
        if (slot >= 0) {
            this.hitmarks[slot] = new Hitmark(id, value, cycle + duration + delay, secondaryId, secondaryValue);
        }
    }

    private findHitmarkSlot(cycle: number, value: number, mode: HitmarkReplaceMode): number {
        const slots = this.hitmarks;
        if (!slots.some((mark) => mark && mark.expiryCycle > cycle)) {
            this.nextHitmark = 0;
        }
        for (let i = 0; i < slots.length; i++) {
            const index = this.nextHitmark;
            this.nextHitmark = (index + 1) % slots.length;
            const mark = slots[index];
            if (!mark || mark.expiryCycle <= cycle) {
                return index;
            }
        }
        if (mode === HitmarkReplaceMode.NONE || slots.length === 0) {
            return -1;
        }
        const byValue = mode === HitmarkReplaceMode.LOWEST_VALUE;
        let slot = 0;
        for (let i = 1; i < slots.length; i++) {
            const candidate = slots[i]!;
            const current = slots[slot]!;
            if (byValue ? candidate.value < current.value : candidate.expiryCycle < current.expiryCycle) {
                slot = i;
            }
        }
        return byValue && slots[slot]!.value >= value ? -1 : slot;
    }

    hasHeadbars(): boolean {
        return this.headbars.length > 0;
    }

    removeHeadbar(id: number): void {
        const index = this.headbars.findIndex((queue) => queue.getFirst()!.type.myID === id);
        if (index >= 0) {
            this.headbars.splice(index, 1);
        }
    }

    addHeadbar({ id, ...update }: HeadbarUpdate & { id: number }): void {
        const type = this.client.configProvider.getConfigType(Js5ConfigGroup.HEADBARTYPE.groupId, id);
        if (type === null) {
            return;
        }

        let insertAt = 0;
        let evict = -1;
        let priority = type.hidePriority;
        for (let i = 0; i < this.headbars.length; i++) {
            const queue = this.headbars[i];
            const existing = queue.getFirst()!.type;
            if (existing.myID === id) {
                this.queueUpdate(queue, update);
                return;
            }
            if (existing.showPriority <= type.showPriority) {
                insertAt = i + 1;
            }
            if (existing.hidePriority > priority) {
                evict = i;
                priority = existing.hidePriority;
            }
        }
        if (this.headbars.length >= this.maxHeadbars) {
            if (evict < 0) {
                return;
            }
            this.headbars.splice(evict, 1);
            if (evict < insertAt) {
                insertAt--;
            }
        }
        const queue = new LinkedList<Headbar>();
        queue.addFirst(new Headbar(type, update));
        this.headbars.splice(insertAt, 0, queue);
    }

    private queueUpdate(queue: LinkedList<Headbar>, update: HeadbarUpdate): void {
        const type = queue.getFirst()!.type;
        let previous: Headbar | null = null;
        for (let bar = queue.getFirst(); bar !== null; bar = queue.getNext()) {
            if (bar.startCycle === update.startCycle) {
                bar.replace(update);
                return;
            }
            if (bar.startCycle > update.startCycle) {
                break;
            }
            previous = bar;
        }
        if (previous === null) {
            if (queue.getLength() < this.maxQueued) {
                queue.addFirst(new Headbar(type, update));
            }
            return;
        }
        queue.addBefore(new Headbar(type, update), previous);
        if (queue.getLength() > this.maxQueued) {
            queue.unlink(queue.getFirst()!);
        }
    }

    getHeadbars(): readonly LinkedList<Headbar>[] {
        const cycle = this.client.gameStateManager.getGameCycle();
        for (let i = this.headbars.length - 1; i >= 0; i--) {
            const queue = this.headbars[i];
            let current = queue.getFirst()!;
            for (let next = queue.getNext(); next !== null && next.startCycle <= cycle; next = queue.getNext()) {
                queue.unlink(current);
                current = next;
            }
            if (current.startCycle + current.duration + current.type.stickTime <= cycle) {
                queue.unlink(current);
                if (queue.getLength() === 0) {
                    this.headbars.splice(i, 1);
                }
            }
        }
        return this.headbars;
    }
}
