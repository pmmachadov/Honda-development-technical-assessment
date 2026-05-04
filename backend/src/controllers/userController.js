import { getUserBalances } from '../services/userService.js';

export async function listUserBalances(req, res, next) {
  try {
    const minBalance = req.validatedQuery.minBalance;
    const users = await getUserBalances(minBalance);
    res.json({ data: users, count: users.length });
  } catch (error) {
    next(error);
  }
}
