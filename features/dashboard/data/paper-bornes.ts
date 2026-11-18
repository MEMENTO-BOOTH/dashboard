export type PaperBorne = {
  id: string;
  name: string;
  avatar: string | null;
  sheets: number;
  max: number;
};

export const PAPER_THRESHOLD = 50;

export const PAPER_BORNES: PaperBorne[] = [];
