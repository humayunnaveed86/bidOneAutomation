import dotenv from 'dotenv';
dotenv.config();

export const ENV = process.env.ENV || '';

dotenv.config({ path: `.env.${ENV}` });

export const BID_ONE_API_URL: string = process.env.BID_ONE_API_URL || '';
export const REPORTS_DIR: string = process.env.REPORTS_DIR || 'test-reports';
