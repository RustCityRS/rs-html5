// 858 bootstrap.bxk (module 660)
import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';
export class MiniMenuGroup {
    member9694: LinkedList = new LinkedList();
    declare member9695: any;
    constructor(b) {
        if (b !== undefined) {
            this.member9695 = b;
        } else {
            throw new Error('1412 ');
        }
    }
    member9691() {
        return this.member9695;
    }
    member9696() {
        return this.member9694.getLength();
    }
    member2038(c) {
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
    getPriority() {
        if (this.member9694.getFirst() !== null) {
            return this.member9694.getFirst().member9697();
        }
        return -1;
    }
}
