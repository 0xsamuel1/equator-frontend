import { isConnected, getPublicKey } from '@stellar/freighter-api';

export const STELLAR_TESTNET_PASSPHRASE = 'Test SDF Network ; September 2015';
export const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org';

export async function connectFreighter(): Promise<string | null> {
  try {
    const connected = await isConnected();
    if (!connected) {
      console.warn('Freighter wallet extension is not installed or detected.');
      return null;
    }
    const pubKey = await getPublicKey();
    return pubKey;
  } catch (error) {
    console.error('Failed to connect to Freighter:', error);
    return null;
  }
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.substring(0, 4)}...${address.substring(address.length - 4)}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
