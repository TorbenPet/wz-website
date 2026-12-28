import { Sequelize, Transaction } from 'sequelize';

export async function withTransaction<T>(
  sequelize: Sequelize,
  transaction: Transaction | undefined,
  callback: (transaction: Transaction) => Promise<T>,
): Promise<T> {
  if (transaction) {
    const transactionSequelize = (transaction as any).sequelize as
      | Sequelize
      | undefined;
    if (transactionSequelize && transactionSequelize !== sequelize) {
      throw new Error(
        'Invalid transaction: transaction belongs to a different database connection',
      );
    }
    return callback(transaction);
  }
  return sequelize.transaction(callback);
}
