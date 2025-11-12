export interface KeyMapping {
  latin: string;
  devanagari: string;
  display?: string;
}

export interface KeyboardSection {
  title: string;
  keys: KeyMapping[];
}
