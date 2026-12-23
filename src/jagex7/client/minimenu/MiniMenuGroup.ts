// 858 bootstrap.bxk (module 660)
import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';
import type { MiniMenuEntry } from './MiniMenuEntry';

type MenuEntry = MiniMenuEntry & { prev?: object };

export class MiniMenuGroup {
    prev?: MiniMenuGroup;

    readonly member9694 = new LinkedList<MenuEntry>();
    readonly member9695: string | null;

    constructor(label: string | null) {
        this.member9695 = label;
    }

    member9691() {
        return this.member9695;
    }

    member9696() {
        return this.member9694.getLength();
    }

    member2038(c: MenuEntry) {
        let d = true;
        if (c.prev !== undefined) {
            this.member9694.unlink(c);
        }
        for (let b = this.member9694.getFirst(); b !== null; b = this.member9694.getNext()) {
            if (MiniMenuPriority.member9692(c.member9697().id, b.member9697().id)) {
                this.member9694.addAfter(c, b);
                return d;
            }
            d = false;
        }
        this.member9694.addLast(c);
        return d;
    }

    getPriorityId(): number | undefined {
        return this.member9694.getFirst()?.member9697().id;
    }
}
