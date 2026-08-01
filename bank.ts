class BankAccount {
  accountHolder: string;
  balance: number;

  constructor(accountHolder: string, initialBalance: number) {
    this.accountHolder = accountHolder;
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited: $${amount}`);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Insufficient funds!");
    } else {
      this.balance -= amount;
      console.log(`Withdrew: $${amount}`);
    }
  }

  displayBalance(): void {
    console.log(`Account Holder: ${this.accountHolder} | Balance: $${this.balance}`);
  }
}

const myAccount = new BankAccount("Ananya", 500);
myAccount.displayBalance();
myAccount.deposit(200);
myAccount.withdraw(150);
myAccount.displayBalance();