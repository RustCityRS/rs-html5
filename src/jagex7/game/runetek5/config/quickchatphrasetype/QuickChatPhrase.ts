// 858 bootstrap.ow (module 525)
export function QuickChatPhrase(b) {
    const e = {} as { member8467: () => any; member8468: () => any; member8469: () => any; setDynamicValue: (h?: any, i?: any) => void };
    let g;
    e.member8467 = function () {
        return g;
    };
    let d;
    e.member8468 = function () {
        return d;
    };
    let c;
    e.member8469 = function () {
        return c;
    };
    e.setDynamicValue = function (h, i) {
        c[h] = i;
    };
    if (b !== undefined && b.member8471 !== undefined && b.member8472 !== undefined) {
        g = b.member8471;
        d = b.member8472;
        if (b.member8473 !== undefined) {
            c = b.member8473;
        } else {
            c = [];
        }
    } else {
        throw new Error('1593 ');
    }
    b = undefined;
    return e;
}
