# SuccessFactors Mock (Employee Central – OData V2)

This Azure Function App provides a **mock implementation of SAP SuccessFactors Employee Central (EC) OData V2 APIs**.  
It is intended to support **local development and onboarding of Entra ID HR‑driven inbound provisioning** without requiring access to a real SuccessFactors tenant.

The mock focuses on **realistic SuccessFactors behavior**, including:

- EC OData V2 response formats
- Effective‑dated data patterns
- Delta‑based extraction semantics

---

## Scope

The mock simulates selected EC OData V2 endpoints commonly used by Entra provisioning flows, including:

- `GET /odata/v2/PerPerson`
- `GET /odata/v2/PerPerson/$count`

Key characteristics:

- Responses follow **OData V2 JSON conventions** (`{ "d": ... }`)
- `$count` requests return **only a scalar count** (no entity payload)
- Paging and filtering parameters (for example `customPageSize`) are accepted but ignored

This allows provisioning engines to:

1. Query the total number of matching persons using `$count`
2. Retrieve paged employee data via follow‑up `/PerPerson` calls

---

## Intended Use

This mock is designed for:

- Local development and debugging
- Integration testing for HR‑driven inbound provisioning
- Demonstrations and onboarding without real HR data

> ⚠️ This project is **not intended for production use**.

---

## Running the Function App

Run the Azure Function App locally (default):

```text
http://localhost:7071
```

Ensure the Function App is running before attempting to onboard or test provisioning.

### Exposing the mock publicly (for Entra provisioning)

To allow Entra ID (or other external systems) to access your locally running Function App, expose it using Microsoft Dev Tunnels.
Dev Tunnels create a temporary public HTTPS endpoint that forwards traffic to your local Function App.

```shell
devtunnel host -p 7071 --allow-anonymous
```

This command:

- Exposes port 7071 publicly over HTTPS
- Generates a temporary public URL
- Does not require authentication (suitable for provisioning tests)

For more information, see the official Dev Tunnels documentation:
https://learn.microsoft.com/azure/developer/dev-tunnels/get-started