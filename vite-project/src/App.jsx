import React, { FC, useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import { Airdrop } from './Airdrop';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';

function App() {
 

  return (
    <ConnectionProvider endpoint={"https://solana-mainnet.g.alchemy.com/v2/m9cimHJsg5-_4xCKhC1zeiE1dFDDQJ8M"}>
     <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton></WalletMultiButton>
          <WalletDisconnectButton></WalletDisconnectButton>
          <div >
            hi there
          </div>
          <Airdrop></Airdrop>
           
        </WalletModalProvider>
     </WalletProvider>
    </ConnectionProvider>
  )
}

export default App
