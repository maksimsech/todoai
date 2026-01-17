import { ObjectId, WithId, Document } from "mongodb";
import { getDatabase } from "./db";

function mapDocument(doc: WithId<Document>): Record<string, unknown> {
  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

export async function list(collection: string): Promise<Record<string, unknown>[]> {
  const db = await getDatabase();
  const documents = await db.collection(collection).find().toArray();
  return documents.map(mapDocument);
}

export async function getById(
  collection: string,
  id: string
): Promise<Record<string, unknown> | null> {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const db = await getDatabase();
  const document = await db
    .collection(collection)
    .findOne({ _id: new ObjectId(id) });

  if (!document) {
    return null;
  }

  return mapDocument(document);
}

export async function create(
  collection: string,
  data: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const db = await getDatabase();
  const document = { ...data, createdAt: new Date() };
  const result = await db.collection(collection).insertOne(document);

  return { id: result.insertedId.toString(), ...document };
}

export async function update(
  collection: string,
  id: string,
  data: Record<string, unknown>
): Promise<Record<string, unknown> | null> {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const db = await getDatabase();
  const result = await db
    .collection(collection)
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: data },
      { returnDocument: "after" }
    );

  if (!result) {
    return null;
  }

  return mapDocument(result);
}

export async function remove(collection: string, id: string): Promise<boolean> {
  if (!ObjectId.isValid(id)) {
    return false;
  }

  const db = await getDatabase();
  const result = await db
    .collection(collection)
    .deleteOne({ _id: new ObjectId(id) });

  return result.deletedCount === 1;
}
