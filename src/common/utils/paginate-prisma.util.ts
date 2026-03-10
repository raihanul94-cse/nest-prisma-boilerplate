export async function paginatePrisma<T>({
  model,
  where,
  page,
  limit,
  orderBy,
  select,
}: {
  model: any;
  where?: any;
  page: number;
  limit: number;
  orderBy?: any;
  select?: any;
}): Promise<{ total: number; data: T[] }> {
  const skip = (page - 1) * limit;

  const [total, data] = await model.$transaction([
    model.count({ where }),
    model.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      select,
    }),
  ]);

  return { total, data };
}
