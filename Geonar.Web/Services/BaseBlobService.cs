using System;
using System.Threading.Tasks;
using Microsoft.Azure.Storage;
using Microsoft.Azure.Storage.Blob;
using Newtonsoft.Json;

namespace Geonar.Web.Services
{
  public abstract class BlobEntity
  {
    public string Id { get; set; }
    public string Owner { get; set; }
  }

  public abstract class BaseBlobService<T> where T : BlobEntity
  {
    public BaseBlobService(string containerName)
    {
      var account = CloudStorageAccount.Parse("DefaultEndpointsProtocol=https;AccountName=two10ra;AccountKey=dmIMUY1mg/qPeOgGmCkO333L26cNcnUA1uMcSSOFMB3cB8LkdDkh02RaYTPLBL8qMqnqazqd6uMxI2bJJEnj0g==");
      var tableClient = account.CreateCloudBlobClient();
      this.Container = tableClient.GetContainerReference(containerName);
    }

    public Task CreateContainer() => this.Container.CreateIfNotExistsAsync();

    protected CloudBlobContainer Container { get; }

    public async Task<T> Get(string id)
    {
      if (string.IsNullOrWhiteSpace(id)) throw new ArgumentNullException(nameof(id));
      try
      {
        var text = await this.Container
          .GetBlockBlobReference(id)
          .DownloadTextAsync();

        if (string.IsNullOrWhiteSpace(text)) return null;

        return JsonConvert.DeserializeObject<T>(text);
      }
      catch (StorageException ex)
      {
        if (ex.Message == "The specified blob does not exist.") return null;
        throw;
      }
    }

    public Task Save(T value)
    {
      if (null == value) throw new ArgumentNullException(nameof(value));
      if (string.IsNullOrWhiteSpace(value.Id)) throw new ArgumentException("missing id");
      var json = JsonConvert.SerializeObject(value);
      return this.Container
        .GetBlockBlobReference(value.Id)
        .UploadTextAsync(json);

    }

    public Task Delete(BlobEntity value)
    {
      if (null == value) throw new ArgumentNullException(nameof(value));
      return this.Container
        .GetBlockBlobReference(value.Id)
        .DeleteIfExistsAsync();
    }

  }
}
