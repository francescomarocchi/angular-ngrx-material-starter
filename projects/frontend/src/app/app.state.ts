import { AppState as ShellAppState } from '@anms/shell';

import { AuthState } from './auth/auth.models';

export interface AppState extends ShellAppState {
  auth: AuthState;
}
