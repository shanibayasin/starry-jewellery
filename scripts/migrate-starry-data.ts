import { createHash } from 'node:crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: '.env.local' });
dotenv.config();

type RawDocument = Record<string, unknown> & { _id: unknown };

interface CollectionPlan {
  name: string;
  sourceCount: number;
  selectedCount: number;
  filter?: Record<string, unknown>;
}

interface PreparedCollection extends CollectionPlan {
  sourceDocuments: RawDocument[];
  targetDocuments: RawDocument[];
  missingDocuments: RawDocument[];
  identicalCount: number;
  conflicts: number;
  targetCount: number;
  orderNumberIndexAction: 'create' | 'replace' | null;
}

const plans: CollectionPlan[] = [
  { name: 'products', sourceCount: 30, selectedCount: 29, filter: { name: { $ne: 'Performance test 1797792386' } } },
  { name: 'categories', sourceCount: 63, selectedCount: 63 },
  { name: 'collections', sourceCount: 27, selectedCount: 27 },
  { name: 'orders', sourceCount: 6, selectedCount: 6 },
  { name: 'reviews', sourceCount: 2, selectedCount: 2 },
  { name: 'users', sourceCount: 12, selectedCount: 2, filter: { role: { $in: ['customer', 'admin'] } } },
  { name: 'wishlists', sourceCount: 1, selectedCount: 1 },
  { name: 'heroslides', sourceCount: 2, selectedCount: 2 },
  { name: 'homepagecategorysettings', sourceCount: 1, selectedCount: 1 },
  { name: 'homepagepromobanners', sourceCount: 0, selectedCount: 0 },
  { name: 'menulinks', sourceCount: 19, selectedCount: 19 },
  { name: 'menusettings', sourceCount: 1, selectedCount: 1 },
  { name: 'shaadiseasoncards', sourceCount: 7, selectedCount: 7 },
  { name: 'shaadiseasonsettings', sourceCount: 1, selectedCount: 1 },
  { name: 'coupons', sourceCount: 0, selectedCount: 0 },
  { name: 'faqcontents', sourceCount: 0, selectedCount: 0 },
  { name: 'salecampaigns', sourceCount: 0, selectedCount: 0 },
  { name: 'adminuploadratelimits', sourceCount: 0, selectedCount: 0 },
  { name: 'banners', sourceCount: 1, selectedCount: 1 },
  { name: 'customers', sourceCount: 2, selectedCount: 2 },
];

const expectedImageReferences = 136;
const expectedCloudinaryImageReferences = 74;

function canonicalize(value: unknown): unknown {
  if (value instanceof Date) return { $date: value.toISOString() };
  if (value instanceof mongoose.Types.ObjectId) return { $oid: value.toHexString() };
  if (Buffer.isBuffer(value)) return { $binary: value.toString('base64') };
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    if (
      typeof record._bsontype === 'string' &&
      typeof record.toString === 'function'
    ) {
      return { $bsonType: record._bsontype, $value: record.toString() };
    }
    return Object.fromEntries(
      Object.keys(record)
        .sort()
        .map((key) => [key, canonicalize(record[key])])
    );
  }
  return value;
}

function documentHash(document: RawDocument): string {
  return createHash('sha256')
    .update(JSON.stringify(canonicalize(document)))
    .digest('hex');
}

function idKey(value: unknown): string {
  if (value instanceof mongoose.Types.ObjectId) return value.toHexString();
  return String(value);
}

function imageMetrics(documents: RawDocument[]) {
  let references = 0;
  let cloudinaryReferences = 0;
  let explicitPublicIds = 0;

  const visit = (value: unknown, key = ''): void => {
    if (typeof value === 'string') {
      const normalizedKey = key.toLowerCase();
      if (normalizedKey.includes('publicid') && value.trim()) {
        explicitPublicIds += 1;
      } else if (
        normalizedKey.includes('image') &&
        /^(https?:\/\/|\/)/i.test(value.trim())
      ) {
        references += 1;
        if (/cloudinary\.com/i.test(value)) cloudinaryReferences += 1;
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => visit(item, key));
      return;
    }
    if (value && typeof value === 'object' && !(value instanceof Date)) {
      Object.entries(value as Record<string, unknown>).forEach(([childKey, child]) =>
        visit(child, childKey)
      );
    }
  };

  documents.forEach((document) => visit(document));
  return { references, cloudinaryReferences, explicitPublicIds };
}

function resolvePath(document: RawDocument, path: string): unknown {
  return path.split('.').reduce<unknown>((current, key) => {
    if (!current || typeof current !== 'object') return undefined;
    return (current as Record<string, unknown>)[key];
  }, document);
}

function uniqueIndexKey(document: RawDocument, keys: string[]): string {
  return JSON.stringify(canonicalize(keys.map((key) => resolvePath(document, key))));
}

async function prepareCollection(
  sourceDb: NonNullable<typeof sourceConnection.db>,
  targetDb: NonNullable<typeof targetConnection.db>,
  plan: CollectionPlan,
  targetCollectionNames: Set<string>
): Promise<PreparedCollection> {
  const sourceCollection = sourceDb.collection<RawDocument>(plan.name);
  const targetCollection = targetDb.collection<RawDocument>(plan.name);
  const sourceCount = await sourceCollection.countDocuments({});
  const sourceDocuments = await sourceCollection
    .find((plan.filter ?? {}) as never)
    .toArray();
  const targetCount = await targetCollection.countDocuments({});
  const targetDocuments = await targetCollection.find({}).toArray();
  const targetById = new Map(targetDocuments.map((document) => [idKey(document._id), document]));
  let identicalCount = 0;
  let conflicts = 0;
  const missingDocuments: RawDocument[] = [];
  let orderNumberIndexAction: PreparedCollection['orderNumberIndexAction'] = null;

  for (const sourceDocument of sourceDocuments) {
    const targetDocument = targetById.get(idKey(sourceDocument._id));
    if (!targetDocument) {
      missingDocuments.push(sourceDocument);
    } else if (documentHash(targetDocument) === documentHash(sourceDocument)) {
      identicalCount += 1;
    } else {
      conflicts += 1;
    }
  }

  const errors: string[] = [];
  if (sourceCount !== plan.sourceCount) {
    errors.push(`source count ${sourceCount}, expected ${plan.sourceCount}`);
  }
  if (sourceDocuments.length !== plan.selectedCount) {
    errors.push(`selected count ${sourceDocuments.length}, expected ${plan.selectedCount}`);
  }
  if (conflicts) errors.push(`${conflicts} same-ID content conflict(s)`);
  if (targetCount !== 0 && !(targetCount === plan.selectedCount && identicalCount === plan.selectedCount)) {
    errors.push(`target count ${targetCount}; expected empty or an exact prior migration`);
  }

  if (!errors.length) {
    const indexes = targetCollectionNames.has(plan.name)
      ? await targetCollection.listIndexes().toArray()
      : [];
    if (plan.name === 'orders') {
      const orderNumberIndex = indexes.find(
        (index) => index.name === 'orderNumber_1'
      );
      const partial = orderNumberIndex?.partialFilterExpression as
        | Record<string, unknown>
        | undefined;
      const partialOrderNumber = partial?.orderNumber as
        | Record<string, unknown>
        | undefined;
      const hasDesiredPartialIndex =
        orderNumberIndex?.unique === true &&
        Object.keys(orderNumberIndex.key).length === 1 &&
        orderNumberIndex.key.orderNumber === 1 &&
        partialOrderNumber?.$type === 'string';
      if (hasDesiredPartialIndex) {
        orderNumberIndexAction = null;
      } else if (!orderNumberIndex) {
        orderNumberIndexAction = 'create';
      } else if (orderNumberIndex.unique === true && !partial) {
        orderNumberIndexAction = 'replace';
      } else {
        errors.push('the existing orderNumber_1 index is not the expected unique index');
      }

      const seenOrderNumbers = new Map<string, string>();
      for (const document of [...targetDocuments, ...sourceDocuments]) {
        const orderNumber = document.orderNumber;
        if (typeof orderNumber !== 'string') continue;
        const id = idKey(document._id);
        const previousId = seenOrderNumbers.get(orderNumber);
        if (previousId && previousId !== id) {
          errors.push('unique string orderNumber values would conflict');
          break;
        }
        seenOrderNumbers.set(orderNumber, id);
      }
    }

    const uniqueIndexes = indexes.filter(
      (index) =>
        index.unique === true &&
        index.name !== '_id_' &&
        !(plan.name === 'orders' && index.name === 'orderNumber_1')
    );
    for (const index of uniqueIndexes) {
      if (index.partialFilterExpression) {
        errors.push(`unique index "${index.name}" has a partial filter requiring manual review`);
        continue;
      }
      const keys = Object.keys(index.key);
      if (!keys.length) continue;
      const seen = new Map<string, string>();
      for (const document of [...targetDocuments, ...sourceDocuments]) {
        if (index.sparse && keys.some((key) => resolvePath(document, key) === undefined)) {
          continue;
        }
        const key = uniqueIndexKey(document, keys);
        const id = idKey(document._id);
        const previousId = seen.get(key);
        if (previousId && previousId !== id) {
          errors.push(`unique index "${index.name}" would conflict`);
          break;
        }
        seen.set(key, id);
      }
    }
  }

  if (errors.length) {
    throw new Error(`${plan.name}: ${errors.join('; ')}`);
  }

  return {
    ...plan,
    sourceDocuments,
    targetDocuments,
    missingDocuments,
    identicalCount,
    conflicts,
    targetCount,
    orderNumberIndexAction,
  };
}

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI must be set in .env.local or the environment.');

const args = process.argv.slice(2);
if (args.some((argument) => argument !== '--apply' && argument !== '--dry-run')) {
  throw new Error('Only --dry-run or --apply is supported.');
}
if (args.includes('--apply') && args.includes('--dry-run')) {
  throw new Error('Choose either --dry-run or --apply.');
}
const apply = args.includes('--apply');

const sourceConnection = mongoose.createConnection(uri, {
  dbName: 'test',
  serverSelectionTimeoutMS: 15000,
});
const targetConnection = mongoose.createConnection(uri, {
  dbName: 'starry_jewellery',
  serverSelectionTimeoutMS: 15000,
});

try {
  await Promise.all([sourceConnection.asPromise(), targetConnection.asPromise()]);
  if (!sourceConnection.db || !targetConnection.db) {
    throw new Error('Could not open both MongoDB databases.');
  }

  const targetCollectionNames = new Set(
    (await targetConnection.db.listCollections({}, { nameOnly: true }).toArray()).map(
      (collection) => collection.name
    )
  );
  const prepared: PreparedCollection[] = [];
  const preflightErrors: string[] = [];
  for (const plan of plans) {
    try {
      prepared.push(
        await prepareCollection(
          sourceConnection.db,
          targetConnection.db,
          plan,
          targetCollectionNames
        )
      );
    } catch (error) {
      preflightErrors.push(error instanceof Error ? error.message : `${plan.name}: unknown error`);
    }
  }
  if (preflightErrors.length) {
    console.error(JSON.stringify({ phase: 'preflight', errors: preflightErrors }, null, 2));
    throw new Error('Preflight failed; no database writes were made.');
  }

  const plannedDocuments = prepared.flatMap((collection) => collection.sourceDocuments);
  const imageCounts = prepared.map((collection) => ({
    collection: collection.name,
    ...imageMetrics(collection.sourceDocuments),
  }));
  const images = imageCounts.reduce(
    (total, current) => ({
      references: total.references + current.references,
      cloudinaryReferences:
        total.cloudinaryReferences + current.cloudinaryReferences,
      explicitPublicIds: total.explicitPublicIds + current.explicitPublicIds,
    }),
    { references: 0, cloudinaryReferences: 0, explicitPublicIds: 0 }
  );
  if (
    images.references !== expectedImageReferences ||
    images.cloudinaryReferences !== expectedCloudinaryImageReferences
  ) {
    throw new Error(
      `Image preflight mismatch: found ${images.references} image references and ${images.cloudinaryReferences} Cloudinary references; expected ${expectedImageReferences} and ${expectedCloudinaryImageReferences}. Per collection: ${JSON.stringify(imageCounts)}. No database writes were made.`
    );
  }

  const report = prepared.map((collection) => ({
    collection: collection.name,
    sourceCount: collection.sourceCount,
    selectedCount: collection.sourceDocuments.length,
    targetCount: collection.targetCount,
    alreadyIdentical: collection.identicalCount,
    wouldInsert: collection.missingDocuments.length,
    ...(collection.orderNumberIndexAction
      ? { orderNumberIndexAction: collection.orderNumberIndexAction }
      : {}),
  }));
  console.log(
    JSON.stringify(
      {
        mode: apply ? 'apply' : 'dry-run',
        sourceDatabase: 'test (read-only)',
        targetDatabase: 'starry_jewellery',
        collections: report,
        totals: {
          selectedDocuments: plannedDocuments.length,
          documentsToInsert: prepared.reduce(
            (total, collection) => total + collection.missingDocuments.length,
            0
          ),
          imageReferences: images.references,
          cloudinaryImageReferences: images.cloudinaryReferences,
          explicitCloudinaryPublicIds: images.explicitPublicIds,
        },
      },
      null,
      2
    )
  );

  if (!apply) {
    console.log('Dry-run only: no database writes were made. Use --apply after reviewing this report.');
  } else {
    const orderCollection = targetConnection.db.collection<RawDocument>('orders');
    let orderNumberIndexChanged = false;
    try {
      const orderIndexAction = prepared.find(
        (collection) => collection.name === 'orders'
      )?.orderNumberIndexAction;
      if (orderIndexAction === 'replace') {
        await orderCollection.dropIndex('orderNumber_1');
      }
      if (orderIndexAction) {
        await orderCollection.createIndex(
          { orderNumber: 1 },
          {
            name: 'orderNumber_1',
            unique: true,
            partialFilterExpression: { orderNumber: { $type: 'string' } },
          }
        );
        orderNumberIndexChanged = true;
      }

      const session = await targetConnection.startSession();
      try {
        await session.withTransaction(async () => {
          for (const collection of prepared) {
            if (!collection.missingDocuments.length) continue;
            await targetConnection.db!.collection<RawDocument>(collection.name).insertMany(
              collection.missingDocuments,
              { session, ordered: true }
            );
          }
        });
      } finally {
        await session.endSession();
      }
    } catch (error) {
      if (orderNumberIndexChanged) {
        const currentOrderCount = await orderCollection.countDocuments({});
        const initialOrderCount =
          prepared.find((collection) => collection.name === 'orders')?.targetCount ?? 0;
        if (currentOrderCount === initialOrderCount) {
          await orderCollection.dropIndex('orderNumber_1');
          if (
            prepared.find((collection) => collection.name === 'orders')
              ?.orderNumberIndexAction === 'replace'
          ) {
            await orderCollection.createIndex(
              { orderNumber: 1 },
              { name: 'orderNumber_1', unique: true }
            );
          }
        } else {
          throw new Error(
            'Migration failed after order documents may have been committed; the partial unique orderNumber index was retained for data integrity.',
            { cause: error }
          );
        }
      }
      throw error;
    }

    const verificationErrors: string[] = [];
    for (const collection of prepared) {
      const target = targetConnection.db.collection<RawDocument>(collection.name);
      const expectedCount = collection.sourceDocuments.length;
      const targetCount = await target.countDocuments({});
      if (targetCount !== expectedCount) {
        verificationErrors.push(
          `${collection.name}: target count ${targetCount}, expected ${expectedCount}`
        );
      }
      for (const sourceDocument of collection.sourceDocuments) {
        const targetDocument = await target.findOne({ _id: sourceDocument._id } as never);
        if (!targetDocument || documentHash(targetDocument) !== documentHash(sourceDocument)) {
          verificationErrors.push(`${collection.name}: document verification failed`);
          break;
        }
      }
      const sourceCount = await sourceConnection.db.collection(collection.name).countDocuments({});
      if (sourceCount !== collection.sourceCount) {
        verificationErrors.push(
          `${collection.name}: source count changed from ${collection.sourceCount} to ${sourceCount}`
        );
      }
      const sourceAfter = await sourceConnection.db
        .collection<RawDocument>(collection.name)
        .find((collection.filter ?? {}) as never)
        .toArray();
      const sourceHashes = new Map(
        sourceAfter.map((document) => [idKey(document._id), documentHash(document)])
      );
      if (
        collection.sourceDocuments.some(
          (document) => sourceHashes.get(idKey(document._id)) !== documentHash(document)
        )
      ) {
        verificationErrors.push(`${collection.name}: source document content changed`);
      }
    }
    if (verificationErrors.length) {
      throw new Error(`Post-migration verification failed: ${verificationErrors.join('; ')}`);
    }
    console.log('Migration committed and verified: document hashes, counts, source counts, and image fields match.');
  }
} finally {
  await Promise.all([sourceConnection.close(), targetConnection.close()]);
}
