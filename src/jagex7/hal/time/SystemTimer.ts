// 858 bootstrap.bgu (module 436)
export class SystemTimer {
    static currentTimeMillis(): number {
        const now = Date.now();
        if (now < previousTime) {
        }
        previousTime = now;
        return now;
    }
}

let previousTime: number | undefined;
