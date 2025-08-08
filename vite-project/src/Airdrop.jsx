import {useConnection, useWallet} from "@solana/wallet-adapter-react"


export function Airdrop() {
    const wallet = useWallet();
    const { connection } = useConnection();
    async function sendAirdropToUser() {
        await connection.requestAirdrop(wallet.publicKey, 1000000000);
        alert("Airdrop sent to user");
    }
    // the usewallet hooj provide the wallet variable inside the airdrop component
    // because i wrapped the airdrop component inside the wallet provider
    
    return <div>
       
      <input type="text" placeholder = "Amount" />
      <button onClick={sendAirdropToUser}>Send Airdrop</button>
    </div>
}