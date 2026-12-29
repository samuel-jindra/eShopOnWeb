# Storefront and basket

## Change a product card

[The catalog page](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/Web/Pages/Index.cshtml) renders the banner and a GET form with brand and type filters. It places the pagination controls above and below the products.

Edit [the product partial](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/Web/Pages/Shared/_product.cshtml) to change every card. It renders the thumbnail, name and price, formats the price with two decimal places and posts **Add to basket** to `/Basket/Index`.

## Trace a repeated addition

[Basket.AddItem](https://github.com/samuel-jindra/eShopOnWeb/blob/main/src/ApplicationCore/Entities/BasketAggregate/Basket.cs) checks the catalog item ID. A new ID creates a line. Adding the same ID again increases the quantity on the existing line. During a merge, `MergeItem` caps the quantity at `BasketItem.MaxQuantity`.

To check a card change, add the same product twice. Expect one line with quantity two. Add a different product and verify it appears separately.
