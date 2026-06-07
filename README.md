# TokenShop DApp

## English version

### Project description

TokenShop DApp is a decentralized blockchain application that allows users to buy and sell ERC20 tokens using Ethereum smart contracts.

The project demonstrates basic blockchain mechanisms such as ERC20 token creation, transaction handling, user permissions, token price management, purchase limits, and integration between a web application and an Ethereum-based local blockchain network.

The application consists of three main parts:

* Solidity smart contracts
* Flask backend using Web3.py
* React frontend integrated with MetaMask

### Implemented features

* Custom ERC20 token: ProjectToken (PTK)
* Buying tokens with ETH
* Selling tokens back to the smart contract
* ERC20 Approve mechanism
* Token price management
* Maximum token purchase limit
* Owner-only permissions using Ownable
* MetaMask wallet integration
* Displaying contract information and user balances
* Automated smart contract tests

### Technologies used

#### Blockchain

* Solidity
* Hardhat
* OpenZeppelin
* Ethereum Local Network

#### Backend

* Python
* Flask
* Flask-CORS
* Web3.py

#### Frontend

* React
* Vite
* Tailwind CSS
* Ethers.js
* MetaMask

---

# Project setup

## Requirements

Before running the project, install:

* Node.js 22+
* npm
* Python 3.11+
* MetaMask

## 1. Install project dependencies

In the main project directory:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

## 2. Configure backend

Go to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python3 -m venv venv
```

Activate it:

```bash
source venv/bin/activate
```

Install Python packages:

```bash
pip install flask flask-cors web3
```

Return to the root directory:

```bash
cd ..
```

## 3. Start local blockchain network

In the first terminal:

```bash
npx hardhat node
```

Hardhat will display test Ethereum accounts and their private keys.

## 4. Deploy smart contracts

In the second terminal:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

This deploys:

* MyToken contract
* TokenShop contract

The deployed contract addresses are stored in:

```text
deployments/contracts.json
```

## 5. Start backend

In the third terminal:

```bash
cd backend
source venv/bin/activate
python app.py
```

Backend runs at:

```text
http://127.0.0.1:5000
```

## 6. Start frontend

In the fourth terminal:

```bash
cd frontend
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

The port may be different depending on Vite.

## 7. Configure MetaMask

Add a local Hardhat network:

```text
Network Name: Hardhat Localhost
RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH
```

Then import one of the test accounts shown by:

```bash
npx hardhat node
```

using its private key.

After connecting MetaMask to the application, users can buy and sell tokens.

## Demo scenario

1. Connect MetaMask to the application.
2. Buy selected amount of tokens.
3. Check updated token balance.
4. Execute Approve.
5. Sell tokens using the Sell function.
6. Change token price as the contract owner.
7. Verify that regular users do not have access to owner-only actions.

---

# Wersja polska

## Opis projektu

TokenShop DApp to zdecentralizowana aplikacja blockchain umożliwiająca kupowanie i sprzedawanie tokenów ERC20 za pomocą inteligentnych kontraktów Ethereum.

Projekt prezentuje podstawowe mechanizmy technologii blockchain, takie jak tworzenie tokena ERC20, obsługa transakcji, zarządzanie uprawnieniami użytkowników, kontrola ceny tokena, limity zakupu oraz integracja aplikacji webowej z lokalną siecią Ethereum.

Aplikacja składa się z trzech głównych części:

* Smart kontraktów napisanych w Solidity
* Backendu Flask wykorzystującego Web3.py
* Frontendu React z integracją MetaMask

## Zrealizowane funkcjonalności

* Własny token ERC20: ProjectToken (PTK)
* Kupowanie tokenów za ETH
* Sprzedaż tokenów do kontraktu
* Mechanizm Approve zgodny ze standardem ERC20
* Zarządzanie ceną tokena
* Limit maksymalnej liczby tokenów w jednej transakcji
* Uprawnienia właściciela przez Ownable
* Integracja z portfelem MetaMask
* Wyświetlanie informacji o kontraktach i saldach użytkownika
* Automatyczne testy smart kontraktów

## Wykorzystane technologie

### Blockchain

* Solidity
* Hardhat
* OpenZeppelin
* Ethereum Local Network

### Backend

* Python
* Flask
* Flask-CORS
* Web3.py

### Frontend

* React
* Vite
* Tailwind CSS
* Ethers.js
* MetaMask

---

# Uruchomienie projektu

## Wymagania

Przed uruchomieniem projektu należy zainstalować:

* Node.js 22+
* npm
* Python 3.11+
* MetaMask

## 1. Instalacja zależności projektu

W głównym katalogu projektu:

```bash
npm install
```

Instalacja zależności frontendu:

```bash
cd frontend
npm install
cd ..
```

## 2. Konfiguracja backendu

Przejście do katalogu backend:

```bash
cd backend
```

Utworzenie środowiska wirtualnego:

```bash
python3 -m venv venv
```

Aktywacja środowiska:

```bash
source venv/bin/activate
```

Instalacja bibliotek:

```bash
pip install flask flask-cors web3
```

Powrót do katalogu głównego:

```bash
cd ..
```

## 3. Uruchomienie lokalnej sieci blockchain

W pierwszym terminalu:

```bash
npx hardhat node
```

Po uruchomieniu zostaną wyświetlone testowe konta Ethereum wraz z kluczami prywatnymi.

## 4. Wdrożenie smart kontraktów

W drugim terminalu:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

Po wykonaniu polecenia zostaną wdrożone:

* kontrakt MyToken
* kontrakt TokenShop

Adresy kontraktów zostaną zapisane w pliku:

```text
deployments/contracts.json
```

## 5. Uruchomienie backendu

W trzecim terminalu:

```bash
cd backend
source venv/bin/activate
python app.py
```

Backend będzie dostępny pod adresem:

```text
http://127.0.0.1:5000
```

## 6. Uruchomienie frontendu

W czwartym terminalu:

```bash
cd frontend
npm run dev
```

Frontend będzie dostępny pod adresem:

```text
http://localhost:5173
```

Port może się różnić w zależności od konfiguracji Vite.

## 7. Konfiguracja MetaMask

Należy dodać lokalną sieć Hardhat:

```text
Network Name: Hardhat Localhost
RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH
```

Następnie należy zaimportować jedno z kont testowych wyświetlonych przez:

```bash
npx hardhat node
```

za pomocą klucza prywatnego.

Po połączeniu MetaMask z aplikacją można wykonywać operacje kupna i sprzedaży tokenów.

## Scenariusz demonstracyjny

1. Połączyć MetaMask z aplikacją.
2. Kupić wybraną liczbę tokenów.
3. Sprawdzić zmianę salda tokenów.
4. Wykonać operację Approve.
5. Sprzedać tokeny za pomocą funkcji Sell.
6. Zmienić cenę tokena jako właściciel kontraktu.
7. Zweryfikować działanie ograniczeń uprawnień dla zwykłych użytkowników.

