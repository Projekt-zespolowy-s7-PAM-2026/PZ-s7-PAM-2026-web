import { Admin } from 'react-admin';
import { dataProvider } from '@/services/dataProvider';
import { env } from '@/config/env';

// Zasoby rejestruj tutaj, np.:
// <Resource name="users" list={UserList} edit={UserEdit} create={UserCreate} />
export function AdminApp() {
  return <Admin dataProvider={dataProvider} title={env.appName} />;
}
