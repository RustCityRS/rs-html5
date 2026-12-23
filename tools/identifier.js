// Adapted from rs-lazarus revision 858 tools/identifier.js for the HTML5 client.
function mergeSort(array, cmp) {
    if (array.length < 2) {
        return array.slice();
    }
    function merge(a, b) {
        const r = [];
        let ai = 0,
            bi = 0,
            i = 0;
        while (ai < a.length && bi < b.length) {
            if (cmp(a[ai], b[bi]) <= 0) {
                r[i++] = a[ai++];
            } else {
                r[i++] = b[bi++];
            }
        }
        if (ai < a.length) {
            r.push.apply(r, a.slice(ai));
        }
        if (bi < b.length) {
            r.push.apply(r, b.slice(bi));
        }
        return r;
    }
    function _ms(a) {
        if (a.length <= 1) {
            return a;
        }
        const m = Math.floor(a.length / 2);
        const left = _ms(a.slice(0, m));
        const right = _ms(a.slice(m));
        return merge(left, right);
    }
    return _ms(array);
}

export const nth_identifier = (() => {
    const leading = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_'.split('');
    const digits = '0123456789'.split('');

    let chars;
    let frequency;
    function reset() {
        frequency = new Map();
        leading.forEach((ch) => frequency.set(ch, 0));
        digits.forEach((ch) => frequency.set(ch, 0));
    }
    function consider(str, delta) {
        for (let i = str.length; --i >= 0;) {
            frequency.set(str[i], frequency.get(str[i]) + delta);
        }
    }
    function compare(a, b) {
        return frequency.get(b) - frequency.get(a);
    }
    function sort() {
        chars = mergeSort(leading, compare).concat(mergeSort(digits, compare));
    }

    reset();
    sort();

    function baseN(num) {
        if (num === 0) {
            reset();
            sort();
        }

        let ret = '',
            base = 54;
        num++;

        do {
            num--;
            ret += chars[num % base];
            num = Math.floor(num / base);
            base = 64;
        } while (num > 0);
        return ret;
    }

    return {
        get: baseN,
        consider,
        reset,
        sort
    };
})();
