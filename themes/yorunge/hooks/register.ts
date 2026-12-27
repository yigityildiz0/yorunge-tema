// yorunge-tema: Claude masaüstü (Code sekmesi) için yörünge teması.
// Tema tanımı yorunge.ts, renkler palet.ts, sahne sahne.ts, seçim ve kancalar cekirdek.ts içindedir.

import type { Register } from 'claude-code'

import { temalariKur } from './cekirdek'
import { YORUNGE } from './yorunge'

export const register: Register = (on, options) => temalariKur(on, options, [YORUNGE], YORUNGE.id)
