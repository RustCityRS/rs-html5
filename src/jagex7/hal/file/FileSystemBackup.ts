// 858 bootstrap.bbe (module 688)
export function FileSystemBackup(h) {
    const b = {} as { log: (n?: any) => void };
    let g = {} as { log: () => void };
    g.log = function () {};
    if (h !== undefined && h.member9811 !== undefined) {
        g = h.member9811;
    } else if (h === undefined || h.silent !== true) {
    }
    let i;
    if (h !== undefined && h.member9812 !== undefined) {
        i = h.member9812;
    }
    let a = undefined;
    let c = new Array();
    const d = function (m) {};
    let j = function (m) {
        m.root.getFile(
            i,
            {
                create: true,
                member9813: true
            },
            function (n) {
                a = n;
            },
            d
        );
        j = undefined;
    };
    const k = function (m) {
        m.root.getFile(
            i,
            {},
            function (n) {
                n.moveTo(m.root, i + '.backup', function (o) {
                    j(m);
                });
            },
            function (n) {
                if (n.name === 'InvalidModificationError' || n.code === DOMException.INVALID_MODIFICATION_ERR) {
                    j(m);
                } else {
                    d(n);
                }
            }
        );
    };
    self.window.requestFileSystem(self.window.TEMPORARY, 5 * 1024 * 1024, k, d);
    let e = false;
    b.log = function (n) {
        c.push(n + '\n');
        if (a !== undefined && e === false) {
            e = true;
            a.createWriter(function (o) {
                o.onwriteend = function (q) {
                    e = false;
                };
                o.onerror = function (q) {
                    e = false;
                };
                o.seek(o.length);
                const blob = new Blob(c, {
                    type: 'text/plain'
                });
                c = Array();
                o.write(blob);
            }, d);
        }
    };
    h = undefined;
    return b;
}
