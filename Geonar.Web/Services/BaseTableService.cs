namespace Geonar.Web.Services
{
  using System.Collections.Generic;
  using System.Threading.Tasks;
  using Microsoft.Azure.Cosmos.Table;

  public abstract class BaseTableService<T> where T : ITableEntity, new()
  {
    public BaseTableService(string tableName)
    {
      var account = CloudStorageAccount.Parse("DefaultEndpointsProtocol=https;AccountName=two10ra;AccountKey=dmIMUY1mg/qPeOgGmCkO333L26cNcnUA1uMcSSOFMB3cB8LkdDkh02RaYTPLBL8qMqnqazqd6uMxI2bJJEnj0g==");
      var tableClient = account.CreateCloudTableClient();
      this.Table = tableClient.GetTableReference(tableName);
    }

    public Task CreateTable() => this.Table.CreateIfNotExistsAsync();

    protected CloudTable Table { get; }

    protected async Task<T> Get(string partitionKey, string rowKey)
    {
      var operation = TableOperation.Retrieve<T>(partitionKey, rowKey);
      var result = await this.Table.ExecuteAsync(operation);
      return (T)result.Result;
    }

    protected async Task<T[]> QueryPartition(string partitionKey)
    {
      var query = new TableQuery<T>()
        .Where(TableQuery.GenerateFilterCondition(nameof(ITableEntity.PartitionKey),
          QueryComparisons.Equal,
          partitionKey));

      TableContinuationToken continuationToken = null;
      var results = new List<T>();

      while (true)
      {
        var result = await this.Table.ExecuteQuerySegmentedAsync<T>(query, continuationToken);
        results.AddRange(result.Results);
        if (result.ContinuationToken != null)
        {
          continuationToken = result.ContinuationToken;
        }
        else
        {
          return results.ToArray();
        }
      }
    }

    protected async Task<T> Save(T value)
    {
      var operation = TableOperation.InsertOrMerge(value);
      var result = await this.Table.ExecuteAsync(operation);
      return (T)result.Result;
    }

    protected Task Delete(T value)
    {
      var operation = TableOperation.Delete(value);
      return this.Table.ExecuteAsync(operation);

    }

  }
}
