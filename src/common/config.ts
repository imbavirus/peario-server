import { config } from 'dotenv';

config();

const toInt = (value: string | undefined, fallback: number) => {
    const n = Number.parseInt(value ?? '', 10);
    return Number.isFinite(n) ? n : fallback;
};

const toBool = (value: string | undefined, fallback: boolean) => {
    if (value == null) return fallback;
    return value === '1' || value.toLowerCase() === 'true' || value.toLowerCase() === 'yes';
};

export const PORT = toInt(process.env.PORT, 8181);
export const USE_HTTPS = toBool(process.env.USE_HTTPS, false);
export const PEM_CERT = process.env.PEM_CERT as unknown as string;
export const PEM_KEY = process.env.PEM_KEY as unknown as string;
export const INTERVAL_CLIENT_CHECK = toInt(process.env.INTERVAL_CLIENT_CHECK, 3000);
export const INTERVAL_ROOM_UPDATE = toInt(process.env.INTERVAL_ROOM_UPDATE, 600000);