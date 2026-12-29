# Catalog API

Use the **PublicApi** URL from the Aspire dashboard for this request. The Web URL serves the storefront.

## List products

`GET /api/catalog-items` allows anonymous requests. Set `API_URL` to the PublicApi origin in your shell, then request the first ten products:

```sh
curl "$API_URL/api/catalog-items?PageIndex=0&PageSize=10"
```

| Parameter      | Effect                               |
| -------------- | ------------------------------------ |
| PageIndex      | Zero-based page number               |
| PageSize       | Number of products requested         |
| CatalogBrandId | Restrict results to one brand        |
| CatalogTypeId  | Restrict results to one product type |

The [endpoint](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/PublicApi/CatalogItemEndpoints/CatalogItemListPagedEndpoint.cs) counts matching products before applying pagination. It skips `PageIndex × PageSize` records. If the first page returns products and a later page is empty, check the offset against the filtered count.

[PublicApi startup](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/PublicApi/Program.cs) registers FastEndpoints and Swagger. Use the generated API description to inspect other operations and their authorization requirements.
