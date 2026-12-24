export function HighlightRowsByID(table: HTMLTableElement, ids: string[]) {
    //Clear old highlights
    for (let index = 0; index < table.rows.length; index++) {
        table.rows[index].classList.remove("trHighlight")
    }

    //Do not highlight any
    if (ids == null) {
        return;
    }

    //Highlight specified cells
    for (let index = 0; index < table.rows.length; index++) {
        const row = table.rows[index];
        const value = row.cells[0].innerHTML
        if (ids.indexOf(value) != -1) {
            row.classList.add("trHighlight")
        }
    }
}

const passwordLowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const passwordUppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const passwordNumbers = "0123456789";
export function GeneratePassword(lenght: number, includeUppercase: boolean, includeNumbers: boolean): string {
    const allChars = passwordLowercaseChars + (includeUppercase ? passwordUppercaseChars : "") + (includeNumbers ? passwordNumbers : "");
    let password = ""
    for (let i = 0; i < lenght; i++) {
        password += allChars.charAt(Math.floor(Math.random() * allChars.length))
    }
    return password
}

export class KeyValuePair<K, V> {
    public key: K
    public value: V
    constructor(key: K, value: V) {
        this.key = key
        this.value = value
    }
    public getValue(): V {
        return this.value
    }
}

export function FormatFileSize(fileSizeBytes: number): string {
    // Approximate to the closest prefixed unit
    const units = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
    const exponent = Math.min(
        Math.floor(Math.log(fileSizeBytes) / Math.log(1024)),
        units.length - 1,
    );
    const approx = fileSizeBytes / 1024 ** exponent;
    return exponent === 0 ? `${fileSizeBytes} bytes` : `${approx.toFixed(3)} ${units[exponent]}`;
}

export function DisableDragAndDrop(element: HTMLElement) {
    element.addEventListener("dragenter", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (ev.dataTransfer != null) {
            ev.dataTransfer.dropEffect = "none"
        }
    })
    element.addEventListener("dragover", (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (ev.dataTransfer != null) {
            ev.dataTransfer.dropEffect = "none"
        }
    })
    element.addEventListener("drop", (ev) => {
        //ev.dataTransfer.dropEffect = "copy"
        ev.stopPropagation();
        ev.preventDefault();
    })
}

export function ContainsText(text: string, searched: string, isCaseSensitive: boolean, seachWords: boolean): boolean {
    //Sort invalid cases
    if(searched.length == 0) {
        return true;
    } else if(text.length == 0) {
        return true;
    }

    //Case sensitive
    text = isCaseSensitive ? text : text.toLowerCase();
    searched = isCaseSensitive ? searched : searched.toLowerCase();

    //Split to words
    const words = seachWords ? searched.split(" ") : [searched]

    //Do checks
    let validChecks = 0;
    for (const word of words) {
        if (word.length == 0) { continue }
        validChecks++;
        if (!text.includes(word)) {
            return false;
        }
    }
    return validChecks > 0;
}

export function DiffArrays<T>(array: T[], compareTo: T[]): [added: T[],removed: T[]] {
    const arraySet = new Set(array)
    const added = compareTo.filter(x => !arraySet.has(x));
    const compareToSet = new Set(compareTo)
    const removed = array.filter(x => !compareToSet.has(x));
    return [added,removed]
}

export function ConvertDateTimeToLocal(date: Date): Date {
  date.setTime(date.getTime() - date.getTimezoneOffset() * 60 * 1000)
  return date;
}

export function FormatDateForDateTimeLocalInput(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}

export function ConvertDateTimeToUTC_SQL(date: Date): string {
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

export function ValidateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function GenerateRandomColor(): string {
	const colorLetters = "0123456789ABCDEF";
	let color = "#";
	for (let i = 0; i < 6; i++) {
		color += colorLetters[Math.floor(Math.random() * 16)];
	}
	return color;
}

export function Sleep(ms: number): Promise<unknown> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function IsCallable<T>(value: T | (() => T) | (() => Promise<T>)): value is (() => T) | (() => Promise<T>) {
  return typeof value === "function";
}

export function FormatDateTimeStringsToLocalDatetime(className: string) {
  //Get all elements
  for (const element of document.getElementsByClassName(className)) {
    const date = new Date(element.innerHTML);
    console.log(element.innerHTML, date)
    if (!Number.isNaN(date.getTime())) {
      element.innerHTML = ConvertDateTimeToLocal(date).toLocaleString()
    }
  }
}
