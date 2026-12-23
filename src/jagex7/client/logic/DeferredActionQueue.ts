// 858 bootstrap.xr (module 742)
interface DeferredAction {
    run(): void;
}

const pending: DeferredAction[] = [];

export class DeferredActionQueue {
    static enqueue(action: DeferredAction): void {
        pending.push(action);
        if (pending.length > 10) {
            pending.shift();
        }
    }

    static service(): void {
        while (pending.length > 0) {
            const action = pending.shift();
            action.run();
        }
    }
}
