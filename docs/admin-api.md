# Admin API

## Documents

### `GET /admin/cms/collections/:collection/documents/:id/references`

For an unknown or deleted document, the route answers `404`. Otherwise it answers:

```json
{
  "references": [
    {
      "collection": "page_settings",
      "field": "homepage_id",
      "id": "pgset_01..."
    }
  ]
}
```

## The Admin's media routes

The picker uses two Admin routes. Like every route under `/admin`, both need an Admin session. The Store API has no media route, as reading a document already returns its records.

### `POST /admin/cms/media`

Uploads a file through the provider. The body is `multipart/form-data` with one `file`. The route returns the record that the provider's `upload` method returned:

```ts
{ media: Media }
```

### `GET /admin/cms/media`

Searches the provider's records through its `list` method.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `q` | string | - | The search text. |
| `mime_type` | string, one or several | - | The MIME types to keep, exact or `type/*`. |
| `limit` | number, 1 to 100 | `10` | The number of records per page. |
| `offset` | number | - | The number of records to skip. |

The route returns a page of records:

```ts
{
  media: Media[]
  count: number
  limit: number
  offset: number
}
```

### When a media route fails

- **The config names no media provider** - `The CMS config names no media provider`, `400` from both routes.
- **The upload body holds no file** - `The body holds no "file"`, `400`.
- **The upload body cannot be parsed, for example because it holds a second file** - `The file could not be read: <reason>`, `400`.
- **The uploaded file is over `maxFileSize`** - `The file is larger than <n> bytes`, `400`.
- **The type of the uploaded file is outside the provider's `mimeTypes`** - `The file type "<type>" is not allowed`, `400`.
- **You search a provider without `list`** - `The media provider "file" does not support search`, `400`.
