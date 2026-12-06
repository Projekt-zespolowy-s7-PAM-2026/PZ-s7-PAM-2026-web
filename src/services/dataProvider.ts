import simpleRestProvider from 'ra-data-simple-rest';
import { env } from '@/config/env';
import { httpClient } from '@/services/httpClient';

export const dataProvider = simpleRestProvider(env.apiUrl, httpClient);
