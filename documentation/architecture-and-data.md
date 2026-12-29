# Architecture and data

Start with the part of the application that owns the change.

| Task                         | Start here                                                                                                                             |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Change the storefront layout | [Web catalog](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/Web/Pages/Index.cshtml)                                        |
| Change basket behavior       | [ApplicationCore basket](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/ApplicationCore/Entities/BasketAggregate/Basket.cs) |
| Inspect database mappings    | [Infrastructure catalog context](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/Infrastructure/Data/CatalogContext.cs)      |
| Configure API middleware     | [PublicApi startup](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/PublicApi/Program.cs)                                    |

## How data reaches the apps

The Aspire host starts SQL Server and supplies connection strings to Web and PublicApi. The catalog database holds products, types, brands, baskets and orders. The identity database holds user credentials. Use Seq in the Aspire dashboard to inspect structured logs from a failed request.

## Change the schema

The apps apply migrations on startup. For a catalog model change, run the following from `src/Web` with the EF Core CLI installed. Replace the example migration name with one describing your change.

```sh
dotnet ef migrations add UpdateCatalogModel --context CatalogContext -p ../Infrastructure/Infrastructure.csproj -s Web.csproj -o Data/Migrations
```

Review the generated migration before restarting the app. Identity changes use `AppIdentityDbContext` and `Identity/Migrations`. See the [repository instructions](https://github.com/samuel-jindra/eShopOnWeb/blob/main/README.md#working-with-ef-core-migrations).
