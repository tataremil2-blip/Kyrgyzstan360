import {randomBytes} from 'node:crypto';
import {writeFileSync} from 'node:fs';
// Per-build key for the disposable demonstration only. No production secrets.
writeFileSync('.travel-preview.key', randomBytes(32), {mode:0o600});
