// 858 d.ckn, f.drz, g.fjp, h.hcv, bootstrap.buk (module 0)
interface Timer {
    running: boolean;
    started: number;
}
interface Profile extends Timer {
    name: string;
    elapsed: number;
    count: number;
    histogram: Record<number, number>;
    timers: Record<string, Timer>;
}

export class Profiler {
    static startTimer(k: string, m?: string | number) {
        if (e && console.time) {
            console.time(d(k, m));
        }
        const n = getTimer(k, m);
        if (n.running) {
            throw new Error('1402 ' + k + '1402 ');
        }
        n.running = true;
        n.started = a();
    }

    static endTimer(k: string, n?: string | number) {
        if (e && console.timeEnd) {
            console.timeEnd(d(k, n));
        }
        const o = profiles[k];
        if (o === undefined) {
            throw new Error('1403 ' + k + '1403 ');
        }
        let q: Timer = o;
        if (n !== undefined) {
            q = o.timers[n];
        }
        if (q === undefined) {
            throw new Error('1404 ' + k + '1404 ' + n + '1404 ');
        }
        if (!q.running) {
            throw new Error('1405 ' + k + (n !== undefined ? '1405 ' + n : '1405 ') + '1405 ');
        }
        q.running = false;
        const r = a() - q.started;
        o.elapsed += r;
        o.count++;
        if (c) {
            const m = 10 * Math.floor(r / 10);
            if (o.histogram[m] === undefined) {
                o.histogram[m] = 1;
            } else {
                o.histogram[m]++;
            }
        }
        if (n !== undefined) {
            delete o.timers[n];
        }
    }

    static member7(k: string, m?: string | number) {
        const n = profiles[k];
        if (n === undefined) {
            return false;
        }
        let o: Timer = n;
        if (m !== undefined) {
            o = n.timers[m];
        }
        if (o === undefined) {
            return false;
        }
        return o.running;
    }

    static member8(k: string, o: number) {
        const n = getProfile(k);
        n.count++;
        n.elapsed += o;
        if (c) {
            const m = 10 * Math.floor(o / 10);
            if (n.histogram[m] === undefined) {
                n.histogram[m] = 1;
            } else {
                n.histogram[m]++;
            }
        }
    }

    static member9() {}
}
const profiles: Record<string, Profile> = {};
let h = false;
const c = false;

function a() {
    let k = self;
    if (k === undefined) {
        k = window;
    }
    if (k.performance !== undefined) {
        if (k.performance.now !== undefined && k.performance.timing !== undefined) {
            return k.performance.now() + k.performance.timing.navigationStart;
        }
    }
    if (!h) {
        h = true;
    }
    return Date.now();
}
const e = false;

function d(k: string, m?: string | number) {
    return k + (m !== undefined ? '(' + m + ')' : '');
}
function getProfile(name: string): Profile {
    return (profiles[name] ??= { name, elapsed: 0, count: 0, running: false, started: 0, histogram: {}, timers: {} });
}
function getTimer(name: string, id?: string | number): Timer {
    const profile = getProfile(name);
    if (id === undefined) {
        return profile;
    }
    return (profile.timers[id] ??= { running: false, started: 0 });
}
