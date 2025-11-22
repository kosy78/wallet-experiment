export interface Asset {
    id: string;
    symbol: string;
    name: string;
    balance: number;
    price: number;
    change24h: number;
    icon: string; // In a real app, this would be a URL or local path
    network?: string;
}

export interface Profile {
    id: string;
    name: string;
    totalBalance: number;
    assets: Asset[];
    color: string;
}

export interface RootAccount {
    id: string;
    name: string;
    type: 'Main' | 'Cold' | 'Hot';
    profiles: Profile[];
    totalBalance: number;
    needsBackup?: boolean;
}

// Helper to get a random neon color
export const PROFILE_COLORS = [
    '#FF0080', // Neon Pink
    '#00C6FB', // Neon Blue
    '#CCFF00', // Neon Lime
    '#7928CA', // Neon Purple
    '#FF9500', // Neon Orange
    '#FF3B30', // Neon Red
    '#00F0FF', // Cyan
    '#FFD600', // Yellow
];

export const getRandomColor = () => PROFILE_COLORS[Math.floor(Math.random() * PROFILE_COLORS.length)];

export const MOCK_ACCOUNTS: RootAccount[] = [
    {
        id: 'wallet-1',
        name: 'Main Wallet',
        type: 'Main',
        totalBalance: 19891.45,
        profiles: [
            {
                id: 'profile-1',
                name: 'Main Account',
                totalBalance: 19891.45,
                color: '#FF0080',
                assets: [
                    {
                        id: 'btc',
                        symbol: 'BTC',
                        name: 'Bitcoin',
                        price: 86456.00,
                        balance: 0.5,
                        change24h: 2.2,
                        icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
                        network: 'Bitcoin'
                    },
                    {
                        id: 'eth',
                        symbol: 'ETH',
                        name: 'Ethereum',
                        price: 2835.00,
                        balance: 4.0,
                        change24h: -2.2,
                        icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
                        network: 'Ethereum'
                    },
                    {
                        id: 'bnb',
                        symbol: 'BNB',
                        name: 'BNB',
                        price: 875.93,
                        balance: 3.0,
                        change24h: -2.2,
                        icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
                        network: 'BNB Smart Chain'
                    },
                    {
                        id: 'ada',
                        symbol: 'ADA',
                        name: 'Cardano',
                        price: 0.45,
                        balance: 1000.0,
                        change24h: 1.5,
                        icon: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
                        network: 'Cardano'
                    }
                ]
            },
            {
                id: 'profile-2',
                name: 'Trading',
                totalBalance: 0,
                color: '#00C6FB',
                assets: []
            }
        ]
    },
    {
        id: 'wallet-2',
        name: 'Cold Storage',
        type: 'Cold',
        totalBalance: 150000.00,
        profiles: [
            {
                id: 'profile-3',
                name: 'Burner',
                totalBalance: 5432.10,
                color: '#FF3B30',
                assets: [
                    {
                        id: 'eth-burner',
                        symbol: 'ETH',
                        name: 'Ethereum',
                        price: 2835.00,
                        balance: 1.5,
                        change24h: 1.2,
                        icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
                        network: 'Ethereum'
                    },
                    {
                        id: 'usdt-burner',
                        symbol: 'USDT',
                        name: 'Tether',
                        price: 1.00,
                        balance: 1179.60,
                        change24h: 0.01,
                        icon: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
                        network: 'Ethereum'
                    }
                ]
            }
        ]
    }
];
