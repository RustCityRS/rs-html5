// 858 bootstrap.xr (module 742)
export const DeferredActionQueue = {} as { member10104: typeof b; service: typeof a };
const e = new Array();
const b = function (g) {
    c(g);
};
DeferredActionQueue.member10104 = b;
var c = function (g) {
    e.push(g);
    if (e.length > 10) {
        e.shift();
    }
};
const a = function () {
    while (e.length > 0) {
        const g = e.shift();
        g.member10105();
    }
};
DeferredActionQueue.service = a;
