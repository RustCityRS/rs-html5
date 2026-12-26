// 831 obf: bootstrap.bhw.j
let method_4108: () => void;

// 831 obf: bootstrap.bhw.i
const field_4466 = 'debugMonitor.';
// 831 obf: bootstrap.bhw.v
const field_4467 = field_4466 + 'open';
// 831 obf: bootstrap.bhw.r
const field_4468 = field_4466 + 'top';
// 831 obf: bootstrap.bhw.x
const field_4469 = field_4466 + 'left';
// 831 obf: bootstrap.bhw.q
const field_4470 = field_4466 + 'width';
// 831 obf: bootstrap.bhw.t
const field_4471 = field_4466 + 'height';
// 831 obf: bootstrap.bhw.u
let field_4472: {
    // 831 obf: bootstrap.url
    url: unknown;
    // 831 obf: bootstrap._vvs
    field_551: unknown;
};
// 831 obf: bootstrap.bhw.e
let field_4473: string;
let field_4474: string;
let field_4475: string;
let field_4476: string;
// 831 obf: bootstrap.bhw.s
let field_4477:
    | {
          // 831 obf: bootstrap.document
          document: unknown;
          // 831 obf: bootstrap.screenTop
          screenTop: string;
          // 831 obf: bootstrap.screenLeft
          screenLeft: string;
          // 831 obf: bootstrap.innerWidth
          innerWidth: string;
          // 831 obf: bootstrap.innerHeight
          innerHeight: string;

          // 831 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 831 obf: bootstrap.bhw.y
const field_4478: ((arg0: unknown) => unknown)[] = [];

// 831 obf: bootstrap.bhw.m
const method_4109 = (): void => {
    for (let var1 = 0; var1 < field_4478.length; var1++) {
        field_4478[var1](DebugMonitor.document);
    }
};

// 831 obf: bootstrap.bhw.d
const method_4110 = (): void => {
    DebugMonitor.document = field_4477!.document;
    method_4109();
};

// 831 obf: bootstrap.bhw.o
const method_4111 = (): void => {
    method_4108();
    field_4477 = undefined;
    DebugMonitor.document = document;
    method_4109();
};

// 831 obf: bootstrap.bhw.g
const method_4112 = (arg0: {
    // 831 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4110();
    } else if (arg0.data === 'beforeUnload') {
        method_4111();
    }
};

// 831 obf: bootstrap.bhw.n
// 831 obf: bootstrap.bhw
export class DebugMonitor {
    private constructor() {}

    // 831 obf: bootstrap.bhw.document
    static document: unknown = document;

    // 831 obf: bootstrap.bhw._bn
    static method_116(arg0: {
        // 831 obf: bootstrap.url
        url: string;
        // 831 obf: bootstrap._vvs
        field_551: string;
    }): void {
        field_4472 = arg0;
    }

    // 831 obf: bootstrap.bhw.open
    static open(): void {
        if (field_4472 === undefined) {
            throw new Error('1 ');
        }
        (field_4477 as
            | {
                  // 831 obf: bootstrap.document
                  document: unknown;
                  // 831 obf: bootstrap.screenTop
                  screenTop: string;
                  // 831 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 831 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 831 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 831 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4472.url as string | URL | undefined, field_4472.url, field_4472.field_551 + method_4113());
    }

    // 831 obf: bootstrap.bhw.close
    static close(): void {
        if (field_4477 !== undefined) {
            field_4477.close();
        }
    }

    // 831 obf: bootstrap.bhw._bp
    static method_117(): void {
        if (field_4477 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 831 obf: bootstrap.bhw.isOpen
    static isOpen(): boolean {
        return field_4477 !== undefined;
    }

    // 831 obf: bootstrap.bhw._bt
    static method_118(arg0: number): void {
        localStorage[arg0 + field_4467] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4108();
            localStorage[arg0 + field_4468] = field_4473;
            localStorage[arg0 + field_4469] = field_4474;
            localStorage[arg0 + field_4470] = field_4475;
            localStorage[arg0 + field_4471] = field_4476;
        }
    }

    // 831 obf: bootstrap.bhw._bu
    static method_119(arg0: number): void {
        const var1 = localStorage[arg0 + field_4467] === 'true';
        (field_4473 as string | number | undefined) = method_4114(arg0 + field_4468);
        (field_4474 as string | number | undefined) = method_4114(arg0 + field_4469);
        (field_4475 as string | number | undefined) = method_4114(arg0 + field_4470);
        (field_4476 as string | number | undefined) = method_4114(arg0 + field_4471);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 831 obf: bootstrap.bhw._bv
    static method_120(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4478.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4112);
}

// 831 obf: bootstrap.bhw.j
method_4108 = (): void => {
    field_4473 = field_4477!.screenTop;
    field_4474 = field_4477!.screenLeft;
    field_4475 = field_4477!.innerWidth;
    field_4476 = field_4477!.innerHeight;
};

// 831 obf: bootstrap.bhw.b
const method_4113 = (): string => {
    let var1 = '';
    if (field_4473 !== undefined) {
        var1 += ',top=' + field_4473;
    }
    if (field_4474 !== undefined) {
        var1 += ',left=' + field_4474;
    }
    if (field_4475 !== undefined) {
        var1 += ',width=' + field_4475;
    }
    if (field_4476 !== undefined) {
        var1 += ',height=' + field_4476;
    }
    return var1;
};

// 831 obf: bootstrap.bhw.a
const method_4114 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
