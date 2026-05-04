import { MongoClient } from 'mongodb';

const uri = 'mongodb://localhost:27018/dev-interview';

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db('dev-interview');

  console.log('=== MongoDB Exercise 1 ===');
  const ex1 = await db.collection('orders').aggregate([
    { $match: { status: 'completed' } },
    {
      $lookup: {
        from: 'orderItems',
        localField: '_id',
        foreignField: 'orderId',
        as: 'items'
      }
    },
    {
      $addFields: {
        orderTotal: {
          $sum: {
            $map: {
              input: '$items',
              as: 'item',
              in: { $multiply: ['$$item.quantity', '$$item.price'] }
            }
          }
        }
      }
    },
    {
      $group: {
        _id: '$userId',
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: '$orderTotal' }
      }
    },
    { $match: { totalSpent: { $gt: 500 } } },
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
        userName: '$user.name',
        totalOrders: 1,
        totalSpent: { $round: ['$totalSpent', 2] }
      }
    },
    { $sort: { totalSpent: -1 } }
  ]).toArray();
  console.log(`Found ${ex1.length} users with totalSpent > 500`);
  console.log(JSON.stringify(ex1.slice(0, 3), null, 2));

  console.log('\n=== MongoDB Exercise 2 ===');
  const ex2 = await db.collection('transactions').aggregate([
    { $match: { status: 'completed', orderId: { $exists: true } } },
    {
      $lookup: {
        from: 'orders',
        localField: 'orderId',
        foreignField: '_id',
        as: 'order'
      }
    },
    { $unwind: '$order' },
    {
      $lookup: {
        from: 'orderItems',
        localField: 'orderId',
        foreignField: 'orderId',
        as: 'items'
      }
    },
    {
      $addFields: {
        orderAmount: {
          $sum: {
            $map: {
              input: '$items',
              as: 'item',
              in: { $multiply: ['$$item.quantity', '$$item.price'] }
            }
          }
        }
      }
    },
    {
      $match: {
        $expr: {
          $gt: [{ $abs: { $subtract: ['$amount', '$orderAmount'] } }, 0.01]
        }
      }
    },
    {
      $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        as: 'user'
      }
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        userName: '$user.name',
        userEmail: '$user.email',
        transactionId: '$_id',
        transactionAmount: '$amount',
        orderId: '$orderId',
        orderAmount: { $round: ['$orderAmount', 2] }
      }
    }
  ]).toArray();
  console.log(`Found ${ex2.length} mismatched transactions`);
  console.log(JSON.stringify(ex2.slice(0, 3), null, 2));

  console.log('\n=== MongoDB Exercise 3 ===');
  const ex3 = await db.collection('orders').aggregate([
    {
      $lookup: {
        from: 'transactions',
        localField: '_id',
        foreignField: 'orderId',
        as: 'txs'
      }
    },
    { $match: { 'txs.1': { $exists: true } } },
    {
      $addFields: {
        hasFailed: {
          $anyElementTrue: {
            $map: {
              input: '$txs',
              as: 'tx',
              in: { $eq: ['$$tx.status', 'failed'] }
            }
          }
        },
        maxDate: {
          $max: {
            $map: { input: '$txs', as: 'tx', in: '$$tx.createdAt' }
          }
        }
      }
    },
    { $match: { hasFailed: true } },
    {
      $addFields: {
        mostRecentTx: {
          $arrayElemAt: [
            {
              $filter: {
                input: '$txs',
                as: 'tx',
                cond: { $eq: ['$$tx.createdAt', '$maxDate'] }
              }
            },
            0
          ]
        }
      }
    },
    {
      $project: {
        _id: 0,
        orderId: '$_id',
        totalTransactions: { $size: '$txs' },
        mostRecentTransactionDate: '$mostRecentTx.createdAt',
        mostRecentTransactionStatus: '$mostRecentTx.status',
        mostRecentTransactionId: '$mostRecentTx._id',
        orderStatus: '$status'
      }
    }
  ]).toArray();
  console.log(`Found ${ex3.length} retried orders`);
  console.log(JSON.stringify(ex3.slice(0, 3), null, 2));

  await client.close();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
