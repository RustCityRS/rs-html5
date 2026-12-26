// 855 obf: bootstrap.bnk.k
let method_4080: () => void;

// 855 obf: bootstrap.bnk.j
const field_4408 = 'debugMonitor.';
// 855 obf: bootstrap.bnk.v
const field_4409 = field_4408 + 'open';
// 855 obf: bootstrap.bnk.s
const field_4410 = field_4408 + 'top';
// 855 obf: bootstrap.bnk.x
const field_4411 = field_4408 + 'left';
// 855 obf: bootstrap.bnk.r
const field_4412 = field_4408 + 'width';
// 855 obf: bootstrap.bnk.t
const field_4413 = field_4408 + 'height';
// 855 obf: bootstrap.bnk.u
let field_4414: {
    // 855 obf: bootstrap.url
    url: unknown;
    // 855 obf: bootstrap._vxy
    field_451: unknown;
};
// 855 obf: bootstrap.bnk.e
let field_4415: string;
let field_4416: string;
let field_4417: string;
let field_4418: string;
// 855 obf: bootstrap.bnk.i
let field_4419:
    | {
          // 855 obf: bootstrap.document
          document: unknown;
          // 855 obf: bootstrap.screenTop
          screenTop: string;
          // 855 obf: bootstrap.screenLeft
          screenLeft: string;
          // 855 obf: bootstrap.innerWidth
          innerWidth: string;
          // 855 obf: bootstrap.innerHeight
          innerHeight: string;

          // 855 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 855 obf: bootstrap.bnk.y
const field_4420: ((arg0: unknown) => unknown)[] = [];

// 855 obf: bootstrap.bnk.n
const method_4081 = (): void => {
    for (let var1 = 0; var1 < field_4420.length; var1++) {
        field_4420[var1](DebugMonitor.document);
    }
};

// 855 obf: bootstrap.bnk.d
const method_4082 = (): void => {
    DebugMonitor.document = field_4419!.document;
    method_4081();
};

// 855 obf: bootstrap.bnk.q
const method_4083 = (): void => {
    method_4080();
    field_4419 = undefined;
    DebugMonitor.document = document;
    method_4081();
};

// 855 obf: bootstrap.bnk.g
const method_4084 = (arg0: {
    // 855 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4082();
    } else if (arg0.data === 'beforeUnload') {
        method_4083();
    }
};

// 855 obf: bootstrap.bnk.o
// 855 obf: bootstrap.bnk
export class DebugMonitor {
    private constructor() {}

    // 855 obf: bootstrap.bnk.document
    static document: unknown = document;

    // 855 obf: bootstrap.bnk._bo
    static method_251(arg0: {
        // 855 obf: bootstrap.url
        url: string;
        // 855 obf: bootstrap._vxy
        field_451: string;
    }): void {
        field_4414 = arg0;
    }

    // 855 obf: bootstrap.bnk.open
    static open(): void {
        if (field_4414 === undefined) {
            throw new Error('787 ');
        }
        (field_4419 as
            | {
                  // 855 obf: bootstrap.document
                  document: unknown;
                  // 855 obf: bootstrap.screenTop
                  screenTop: string;
                  // 855 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 855 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 855 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 855 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4414.url as string | URL | undefined, field_4414.url, field_4414.field_451 + method_4085());
    }

    // 855 obf: bootstrap.bnk.close
    static close(): void {
        if (field_4419 !== undefined) {
            field_4419.close();
        }
    }

    // 855 obf: bootstrap.bnk._bp
    static method_252(): void {
        if (field_4419 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 855 obf: bootstrap.bnk.isOpen
    static isOpen(): boolean {
        return field_4419 !== undefined;
    }

    // 855 obf: bootstrap.bnk._bt
    static method_253(arg0: number): void {
        localStorage[arg0 + field_4409] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4080();
            localStorage[arg0 + field_4410] = field_4415;
            localStorage[arg0 + field_4411] = field_4416;
            localStorage[arg0 + field_4412] = field_4417;
            localStorage[arg0 + field_4413] = field_4418;
        }
    }

    // 855 obf: bootstrap.bnk._bu
    static method_254(arg0: number): void {
        const var1 = localStorage[arg0 + field_4409] === 'true';
        (field_4415 as string | number | undefined) = method_4086(arg0 + field_4410);
        (field_4416 as string | number | undefined) = method_4086(arg0 + field_4411);
        (field_4417 as string | number | undefined) = method_4086(arg0 + field_4412);
        (field_4418 as string | number | undefined) = method_4086(arg0 + field_4413);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 855 obf: bootstrap.bnk._bv
    static method_255(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4420.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4084);
}

// 855 obf: bootstrap.bnk.k
method_4080 = (): void => {
    field_4415 = field_4419!.screenTop;
    field_4416 = field_4419!.screenLeft;
    field_4417 = field_4419!.innerWidth;
    field_4418 = field_4419!.innerHeight;
};

// 855 obf: bootstrap.bnk.b
const method_4085 = (): string => {
    let var1 = '';
    if (field_4415 !== undefined) {
        var1 += ',top=' + field_4415;
    }
    if (field_4416 !== undefined) {
        var1 += ',left=' + field_4416;
    }
    if (field_4417 !== undefined) {
        var1 += ',width=' + field_4417;
    }
    if (field_4418 !== undefined) {
        var1 += ',height=' + field_4418;
    }
    return var1;
};

// 855 obf: bootstrap.bnk.a
const method_4086 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
