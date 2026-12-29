# Testing and Docker Compose

## Run unit tests

The [SDK configuration](https://github.com/samuel-jindra/eShopOnWeb/blob/main/global.json) selects Microsoft.Testing.Platform. From the repository root, target the [unit test project](https://github.com/samuel-jindra/eShopOnWeb/blob/main/tests/UnitTests/UnitTests.csproj):

```sh
dotnet test --project tests/UnitTests/UnitTests.csproj
```

## Start the Compose stack

For the Docker Compose configuration described in the [README](https://github.com/samuel-jindra/eShopOnWeb/blob/main/README.md#running-the-sample-using-docker), run:

```sh
docker-compose build
docker-compose up
```

Check Web on port `5106` and PublicApi on port `5200`. Aspire uses different endpoints.

## Check the running application

1. Load the catalog, select a brand and verify that the filter persists as you page through results.
2. Add a product twice and check the basket quantity.
3. Request the first catalog page from PublicApi and check for a successful response.
4. If login fails after switching environments, retry in a private browser window to rule out stale cookies.

Stop the stack with `docker-compose down` from the same directory.
