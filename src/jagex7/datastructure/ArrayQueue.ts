// 858 h.fzv, bootstrap.gw (module 212)
export class ArrayQueue<T = unknown> {
    private data: (T | undefined)[] = [];
    private head = 0;
    private tail = 0;

    private readonly compact: boolean;

    constructor(compact = true) {
        this.compact = compact;
    }

    member2698(value: T): void {
        this.data[this.tail++] = value;
    }

    member2699(): T | undefined {
        if (this.head === this.tail) {
            return undefined;
        }
        const value = this.data[this.head++];
        if (this.compact && (this.data.length - this.head) << 1 <= this.data.length) {
            this.data = this.data.slice(this.head);
            this.head = 0;
            this.tail = this.data.length;
        } else {
            this.data[this.head - 1] = undefined;
            // Fixed storage is reused in place once the consumer catches up.
            if (!this.compact && this.head === this.tail) {
                this.head = 0;
                this.tail = 0;
            }
        }
        return value;
    }

    member2700(): T | undefined {
        return this.head === this.tail ? undefined : this.data[this.head];
    }

    getItem(index: number): T {
        if (index < 0) {
            throw new Error('1017 ');
        }
        if (index >= this.getLength()) {
            throw new Error('1018 ');
        }
        return this.data[this.head + index]!;
    }

    getLength(): number {
        return this.tail - this.head;
    }
}
