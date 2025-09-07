const session = await mongoose.startSession();
session.startTransaction();
try {
  await collection1.insertOne({ name: 'A' }, { session });
  await collection2.insertOne({ name: 'B' }, { session });
  await session.commitTransaction();
} catch (e) {
  await session.abortTransaction();
} finally {
  session.endSession();
}
