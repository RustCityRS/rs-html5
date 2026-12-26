// 780 obf: bootstrap.bxf.i
let method_4086: () => void;

// 780 obf: bootstrap.bxf.h
const field_4384 = 'debugMonitor.';
// 780 obf: bootstrap.bxf.s
const field_4385 = field_4384 + 'open';
// 780 obf: bootstrap.bxf.p
const field_4386 = field_4384 + 'top';
// 780 obf: bootstrap.bxf.t
const field_4387 = field_4384 + 'left';
// 780 obf: bootstrap.bxf.o
const field_4388 = field_4384 + 'width';
// 780 obf: bootstrap.bxf.q
const field_4389 = field_4384 + 'height';
// 780 obf: bootstrap.bxf.r
let field_4390: {
    // 780 obf: bootstrap.url
    url: unknown;
    // 780 obf: bootstrap._uji
    field_674: unknown;
};
// 780 obf: bootstrap.bxf.e
let field_4391: string;
let field_4392: string;
let field_4393: string;
let field_4394: string;
// 780 obf: bootstrap.bxf.u
let field_4395:
    | {
          // 780 obf: bootstrap.document
          document: unknown;
          // 780 obf: bootstrap.screenTop
          screenTop: string;
          // 780 obf: bootstrap.screenLeft
          screenLeft: string;
          // 780 obf: bootstrap.innerWidth
          innerWidth: string;
          // 780 obf: bootstrap.innerHeight
          innerHeight: string;

          // 780 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 780 obf: bootstrap.bxf.v
const field_4396: ((arg0: unknown) => unknown)[] = [];

// 780 obf: bootstrap.bxf.k
const method_4087 = (): void => {
    for (let var1 = 0; var1 < field_4396.length; var1++) {
        field_4396[var1](DebugMonitor.document);
    }
};

// 780 obf: bootstrap.bxf.d
const method_4088 = (): void => {
    DebugMonitor.document = field_4395!.document;
    method_4087();
};

// 780 obf: bootstrap.bxf.n
const method_4089 = (): void => {
    method_4086();
    field_4395 = undefined;
    DebugMonitor.document = document;
    method_4087();
};

// 780 obf: bootstrap.bxf.f
const method_4090 = (arg0: {
    // 780 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4088();
    } else if (arg0.data === 'beforeUnload') {
        method_4089();
    }
};

// 780 obf: bootstrap.bxf.m
// 780 obf: bootstrap.bxf
export class DebugMonitor {
    private constructor() {}

    // 780 obf: bootstrap.bxf.document
    static document: unknown = document;

    // 780 obf: bootstrap.bxf._bp
    static method_444(arg0: {
        // 780 obf: bootstrap.url
        url: string;
        // 780 obf: bootstrap._uji
        field_674: string;
    }): void {
        field_4390 = arg0;
    }

    // 780 obf: bootstrap.bxf.open
    static open(): void {
        if (field_4390 === undefined) {
            throw new Error('630 ');
        }
        (field_4395 as
            | {
                  // 780 obf: bootstrap.document
                  document: unknown;
                  // 780 obf: bootstrap.screenTop
                  screenTop: string;
                  // 780 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 780 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 780 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 780 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4390.url as string | URL | undefined, field_4390.url, field_4390.field_674 + method_4091());
    }

    // 780 obf: bootstrap.bxf.close
    static close(): void {
        if (field_4395 !== undefined) {
            field_4395.close();
        }
    }

    // 780 obf: bootstrap.bxf._bt
    static method_445(): void {
        if (field_4395 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 780 obf: bootstrap.bxf.isOpen
    static isOpen(): boolean {
        return field_4395 !== undefined;
    }

    // 780 obf: bootstrap.bxf._bv
    static method_446(arg0: number): void {
        localStorage[arg0 + field_4385] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4086();
            localStorage[arg0 + field_4386] = field_4391;
            localStorage[arg0 + field_4387] = field_4392;
            localStorage[arg0 + field_4388] = field_4393;
            localStorage[arg0 + field_4389] = field_4394;
        }
    }

    // 780 obf: bootstrap.bxf._bw
    static method_447(arg0: number): void {
        const var1 = localStorage[arg0 + field_4385] === 'true';
        (field_4391 as string | number | undefined) = method_4092(arg0 + field_4386);
        (field_4392 as string | number | undefined) = method_4092(arg0 + field_4387);
        (field_4393 as string | number | undefined) = method_4092(arg0 + field_4388);
        (field_4394 as string | number | undefined) = method_4092(arg0 + field_4389);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 780 obf: bootstrap.bxf._by
    static method_448(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4396.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4090);
}

// 780 obf: bootstrap.bxf.i
method_4086 = (): void => {
    field_4391 = field_4395!.screenTop;
    field_4392 = field_4395!.screenLeft;
    field_4393 = field_4395!.innerWidth;
    field_4394 = field_4395!.innerHeight;
};

// 780 obf: bootstrap.bxf.b
const method_4091 = (): string => {
    let var1 = '';
    if (field_4391 !== undefined) {
        var1 += ',top=' + field_4391;
    }
    if (field_4392 !== undefined) {
        var1 += ',left=' + field_4392;
    }
    if (field_4393 !== undefined) {
        var1 += ',width=' + field_4393;
    }
    if (field_4394 !== undefined) {
        var1 += ',height=' + field_4394;
    }
    return var1;
};

// 780 obf: bootstrap.bxf.a
const method_4092 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
