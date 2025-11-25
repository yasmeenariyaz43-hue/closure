function createBankAccount() {
    let balance = 0;
    const transactionsListHistory = [];

    return {
        deposit: function(amount) {
            if (amount > 0) {
                balance += amount;
                transactionsListHistory.push({ type: 'deposit', amount: amount, date: new Date() });
                console.log(`Deposited: ${amount}`);
            }
        },
        withdraw: function(amount) {
            if (amount > 0 && amount <= balance) {
                balance -= amount;
                transactionsListHistory.push({ type: 'withdraw', amount: amount, date: new Date() });
                console.log(`Withdrawn: ${amount}`);
            } else {
                console.log("Insufficient balance");
            }
        },
        checkBalance: function() {
            return balance;
        },
        getTransactions: function() {
            return transactionsListHistory;
        }
    };
}

const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(480);
console.log(account.balance); // Output: undefined
console.log("Current balance:", account.checkBalance()); // Output: Current balance: 300
console.log("Transaction History:", account.getTransactions());