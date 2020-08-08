using System;
using System.Threading.Tasks;
using Microsoft.Azure.Storage;
using Microsoft.Azure.Storage.Blob;

namespace Geonar.Web.Services
{
  public class DataService
  {
    public DataService()
    {
      var account = CloudStorageAccount.Parse("DefaultEndpointsProtocol=https;AccountName=two10ra;AccountKey=dmIMUY1mg/qPeOgGmCkO333L26cNcnUA1uMcSSOFMB3cB8LkdDkh02RaYTPLBL8qMqnqazqd6uMxI2bJJEnj0g==");
      var tableClient = account.CreateCloudBlobClient();
      this.Container = tableClient.GetContainerReference("datasources");
    }

    public Task CreateContainer() => this.Container.CreateIfNotExistsAsync();

    protected CloudBlobContainer Container { get; }

    public async Task<string> Get(string id)
    {
      if (string.IsNullOrWhiteSpace(id)) throw new ArgumentNullException(nameof(id));
      try
      {
        return await this.Container
          .GetBlockBlobReference(id)
          .DownloadTextAsync();
      }
      catch (StorageException ex)
      {
        if (ex.Message == "The specified blob does not exist.") return null;
        throw;
      }
    }

    string GetFilename(string partition, string filename)
    {
      return string.Join("/", partition, filename);
    }

    public Task Save(string partition, string filename, string value)
    {
      if (string.IsNullOrWhiteSpace(partition)) throw new ArgumentNullException(nameof(partition));
      if (string.IsNullOrWhiteSpace(filename)) throw new ArgumentNullException(nameof(filename));
      if (string.IsNullOrWhiteSpace(value)) throw new ArgumentNullException(nameof(value));

      return this.Container
        .GetBlockBlobReference(GetFilename(partition, filename))
        .UploadTextAsync(value);

    }

    public Task Delete(string partition, string filename)
    {
      if (string.IsNullOrWhiteSpace(partition)) throw new ArgumentNullException(nameof(partition));
      if (string.IsNullOrWhiteSpace(filename)) throw new ArgumentNullException(nameof(filename));

      return this.Container
        .GetBlockBlobReference(GetFilename(partition, filename))
        .DeleteIfExistsAsync();
    }


    public string GetUrl(string partition, string filename)
    {
      var blob = this.Container.GetBlockBlobReference(GetFilename(partition, filename));

      var adHocSAS = new SharedAccessBlobPolicy
      {
        SharedAccessExpiryTime = DateTime.UtcNow.AddHours(24),
        Permissions = SharedAccessBlobPermissions.Read
      };

      return blob.Uri.AbsoluteUri + blob.GetSharedAccessSignature(adHocSAS);
    }
  }
}
