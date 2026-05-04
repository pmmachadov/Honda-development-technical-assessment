import { Transaction } from '../models/Transaction.js';

export async function getUserBalances(minBalance = null) {
  const pipeline = [
    { $match: { status: 'completed' } },
    {
      $group: {
        _id: '$userId',
        balance: { $sum: '$amount' }
      }
    },
    ...(minBalance !== null
      ? [{ $match: { balance: { $gte: minBalance } } }]
      : []),
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user'
      }
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        userId: '$_id',
        userName: '$user.name',
        userEmail: '$user.email',
        balance: { $round: ['$balance', 2] }
      }
    },
    { $sort: { balance: -1 } }
  ];

  return Transaction.aggregate(pipeline);
}
