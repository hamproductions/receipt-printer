import { useSyncExternalStore } from 'react';
import { css } from '../../styled-system/css';
import { Button } from '../components/ui/button';
import { describeSync } from '../personal-sync/pages';
import { account, ACCOUNT_URL } from './account';

const look = css({ justifySelf: 'start', minHeight: '44px', marginTop: '12px', padding: '10px 0', border: '0', background: 'none', color: 'ink', textDecoration: 'underline' });

export function AccountLine() {
  const status = useSyncExternalStore(account.sync.subscribe, account.sync.getStatus);
  if (!account.isConnected()) {
    return (
      <Button type="button" className={look} onClick={() => void account.connect()}>
        Sync with my account
      </Button>
    );
  }
  return (
    <a className={look} href={ACCOUNT_URL}>
      {describeSync(status)}
    </a>
  );
}
