const result = await orders.aggregate([
  { $group: { _id: '$status', total: { $sum: '$amount' } } }
]);
