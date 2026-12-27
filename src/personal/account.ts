import type { AppManifest } from '../apps/types';
import type { ShelfItem } from '../persistence';
import { localStorageCollection, quietStorage } from '../personal-sync/browser';
import { createDirect } from '../personal-sync/direct';
import { listCollection, whole } from '../personal-sync/stored';

export const ACCOUNT_URL = 'https://personal.ham-san.net/account/';

const inOnePiece = (path: string[]) => (path.length === 0 ? whole : undefined);

export const account = createDirect({
  app: 'inkless',
  publicUrl: 'https://hamproductions.github.io/receipt-printer/',
  collections: {
    designs: listCollection({
      key: 'inkless:shelf',
      mark: 'personal-sync:inkless-designs',
      storage: quietStorage,
      order: (left, right) => (right as ShelfItem).savedAt - (left as ShelfItem).savedAt,
      rule: inOnePiece,
      title: (item) => (item as ShelfItem).doc?.name
    }),
    templates: listCollection({
      key: 'inkless:templates',
      mark: 'personal-sync:inkless-templates',
      storage: quietStorage,
      rule: inOnePiece,
      title: (item) => (item as AppManifest).name
    }),
    paper: localStorageCollection({
      mark: 'inkless-paper',
      includes: (key) => key === 'inkless:current',
      rules: { 'inkless:current': inOnePiece },
      titles: { 'inkless:current': 'Paper in the editor' }
    })
  }
});
