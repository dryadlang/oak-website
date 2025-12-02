export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const api = {
  packages: {
    list: () => `${API_BASE_URL}/api/packages`,
    get: (name: string) => `${API_BASE_URL}/api/packages/${name}`,
    create: () => `${API_BASE_URL}/api/packages`,
    install: (name: string) => `${API_BASE_URL}/api/install/${name}`,
  },
};