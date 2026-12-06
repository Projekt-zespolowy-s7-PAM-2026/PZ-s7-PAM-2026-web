import { Admin, Resource } from 'react-admin';
import { authProvider } from '@/services/auth/authProvider';
import { dataProvider } from '@/services/dataProvider';
import { env } from '@/config/env';
import { LoginPage } from './LoginPage';

function Placeholder() {
  return <div style={{ padding: 24 }}>Panel administratora – w budowie.</div>;
}

// Zasoby rejestruj tutaj, np.:
// <Resource name="users" list={UserList} edit={UserEdit} create={UserCreate} />
export function AdminApp() {
  return (
    <Admin
      dataProvider={dataProvider}
      authProvider={authProvider}
      loginPage={LoginPage}
      requireAuth
      title={env.appName}
    >
      <Resource name="users" list={Placeholder} />
    </Admin>
  );
}
