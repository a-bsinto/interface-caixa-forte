// --- CONFIGURAÇÃO - COLE OS SEUS DADOS AQUI ---
const contractAddress = "0x2b508a0F616654eA38d23EbFe1A3e1dDBfB59225";
const contractABI = [ /* [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "stateMutability": "payable",
        "type": "receive"
    },
    {
        "inputs": [],
        "name": "withdraw",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
] */ ];
// --- FIM DA CONFIGURAÇÃO ---

// Variáveis globais
let provider;
let signer;
let contract;

// Elementos do HTML
const connectButton = document.getElementById('connectButton');
const statusText = document.getElementById('statusText');
const controlsDiv = document.getElementById('controls');
const withdrawButton = document.getElementById('withdrawButton');

// Event Listeners
connectButton.addEventListener('click', connectWallet);
withdrawButton.addEventListener('click', withdrawFunds);

// Funções
async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            // Pedir permissão à MetaMask para aceder às contas
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();
            contract = new ethers.Contract(contractAddress, contractABI, signer);
            
            const walletAddress = await signer.getAddress();
            statusText.textContent = `Conectado: ${walletAddress.substring(0, 6)}...${walletAddress.substring(38)}`;
            connectButton.classList.add('hidden');
            controlsDiv.classList.remove('hidden');

        } catch (error) {
            console.error("User denied account access", error);
            statusText.textContent = "Falha ao conectar. Por favor, tente novamente.";
        }
    } else {
        statusText.textContent = "MetaMask não detectada! Por favor, instale a extensão.";
    }
}

async function withdrawFunds() {
    statusText.textContent = "A iniciar retirada...";
    try {
        // Chamar a função "withdraw" do nosso smart contract
        const tx = await contract.withdraw();
        
        statusText.textContent = "A processar transação... Por favor, aguarde.";
        
        // Esperar que a transação seja confirmada na blockchain
        await tx.wait();
        
        statusText.textContent = "Sucesso! Fundos retirados para a sua carteira.";
        alert("Retirada concluída com sucesso!");

    } catch (error) {
        console.error("Erro na retirada:", error);
        statusText.textContent = `Erro: ${error.reason || error.message}`;
        alert(`Erro na retirada: ${error.reason || error.message}`);
    }
}