import simpleRestProvider from 'ra-data-simple-rest';
import { env } from '@/config/env';

export const dataProvider = simpleRestProvider(env.apiUrl);
