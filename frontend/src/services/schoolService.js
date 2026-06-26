import { request } from './api';

export const getSchools = () => request('/schools');
export const getPackages = () => request('/packages');
