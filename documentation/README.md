# eShopOnWeb

eShopOnWeb is an ASP.NET Core sample storefront. Shoppers browse products and add them to a basket. Administrators use a Blazor WebAssembly interface that calls PublicApi.

## Run the shop

Install the [.NET SDK](https://dotnet.microsoft.com/download) specified in [global.json](https://github.com/samuel-jindra/eShopOnWeb/blob/main/global.json) (11.0.100 with latest-feature roll-forward). Start Docker Desktop or Podman. From the repository root, run:

```sh
dotnet run --project src/eShopWeb.AppHost
```

Open the Aspire dashboard URL printed in the terminal. Wait for SQL Server, Web and PublicApi to start. Then open the [storefront](https://localhost:5001/) and check that the catalog loads. The [admin area](https://localhost:5001/admin) uses the same Web host.

## Run without containers

Run these commands in separate terminals from the repository root:

```sh
dotnet run --project src/Web -- --UseOnlyInMemoryDatabase=true
dotnet run --project src/PublicApi -- --UseOnlyInMemoryDatabase=true
```

Each process keeps its own temporary data. Use Aspire when you need to see admin changes in the storefront.

[Browse the repository](https://github.com/samuel-jindra/eShopOnWeb)
