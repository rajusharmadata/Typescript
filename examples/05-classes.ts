// Classes with access modifiers and a readonly field.
class BankAccount {
  readonly accountNo: string;
  private balance: number;
  constructor(accountNo: string, opening: number) {
    this.accountNo = accountNo;
    this.balance = opening;
  }
  deposit(amount: number): number { this.balance += amount; return this.balance; }
  get currentBalance(): number { return this.balance; }
}
const acc = new BankAccount("SB-1001", 5000);
acc.deposit(1500);
console.log(acc.accountNo, acc.currentBalance);
