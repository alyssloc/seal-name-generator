import nameEndingsCsv from '../data/name_endings.csv?raw'

type NameEnding = {
    suffix: string
    sealified: string
}

function parseNameEndings(csv: string): NameEnding[] {
    const [headerLine, ...lines] = csv.trim().split(/\r?\n/)
    if (!headerLine) {
        return []
    }

    const headers = headerLine.split(',').map((header) => header.trim())
    const suffixIndex = headers.indexOf('Suffix')
    const sealifiedIndex = headers.indexOf('Sealified')

    if (suffixIndex === -1 || sealifiedIndex === -1) {
        return []
    }

    return lines
        .map((line) => {
            const columns = line.split(',')
            return {
                suffix: (columns[suffixIndex] ?? '').trim().toLowerCase(),
                sealified: (columns[sealifiedIndex] ?? '').trim(),
            }
        })
        .filter((row) => row.suffix && row.sealified)
}

const nameEndings = parseNameEndings(nameEndingsCsv)
const endingsByLength = new Map<number, NameEnding[]>()

for (const ending of nameEndings) {
    const length = ending.suffix.length
    const endings = endingsByLength.get(length) ?? []
    endings.push(ending)
    endingsByLength.set(length, endings)
}

/*
Logic for 'sealifying' name
- first, if the name ends with one of the suffixes (start with last 4, then last 3, then last 2 chars) in name_endings
- if the name starts with a consonant and then is followed by any vowels (including y),
  replace Consotant + {i, e, o, u, a, y} + l with 'Seal'
- if the name starts with a vowel, replace that first letter with Seal
- otherwise, just append 'seal' to the end of the name
*/

export function Sealify(input: string): string {
    const name = input.trim();
    if (!name) {
        return '';
    }

    for (const length of [4, 3, 2]) {
        if (name.length < length) continue;
        const ending = name.slice(-length).toLowerCase();
        const match = endingsByLength
            .get(length)
            ?.find((row) => row.suffix === ending);

        if (match) {
            return match.sealified;
        }
    }


    const consonantVowelL = /^([^aeiouy][aeiouy]l)/i;
    const consonantMatch = name.match(consonantVowelL);
    if (consonantMatch) {
        return `Seal${name.slice(consonantMatch[1].length)}`;
    }

    if (/^[aeiouy]/i.test(name)) {
        return `Seal${name.slice(1)}`;
    }

    return `${name}seal`;
}