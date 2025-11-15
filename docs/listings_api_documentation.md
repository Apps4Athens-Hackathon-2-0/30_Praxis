# Listings API Documentation

This documentation describes the behavior of the `GET` and `POST` handlers for the Listings API implemented using Next.js API routes, Prisma, and NextAuth.

---

## **GET /api/listings**
Fetches listings based on optional query parameters.

### **Query Parameters**
- `location` *(string, optional)* — Filters listings whose `location` contains the provided value (case-insensitive).
- `tags` *(string, optional)* — Filters listings whose `tags` field contains the provided value (case-insensitive).
- `type` *(string, optional)* — Filters listings by user type.

### **Behavior**
1. Parses query parameters from the request URL.
2. Builds a dynamic Prisma `where` filter object.
3. Executes `prisma.listings.findMany()` with the constructed filters.
4. Returns a JSON array of matching listings.

### **Success Response (200)**
```
[
  {
    "id": "...",
    "name": "...",
    "description": "...",
    "location": "...",
    "tags": "...",
    "user_id": "...",
    ...
  }
]
```

### **Error Response (501)**
```
{
  "error": "<error message>"
}
```

---

## **POST /api/listings**
Creates a new listing.

### **Request Body**
| Field        | Type   | Required | Description               |
|--------------|--------|----------|---------------------------|
| `name`       | string | Yes      | Name of the listing       |
| `description`| string | Yes      | Listing description       |
| `location`   | string | Yes      | Listing location          |
| `user_id`    | string | Yes      | ID of the user creating it|

### **Behavior**
1. Generates the current timestamp using `now()`.
2. Extracts and validates required fields from the JSON body.
3. Checks if the provided user exists in the database.
4. If valid, creates a new listing via Prisma.
5. Returns a confirmation message with the created listing's ID.

### **Success Response (201)**
```
{
  "message": "Listing created successfully",
  "userId": "<listing id>"
}
```

### **Client Error Response (400)**
Missing fields:
```
{
  "error": "Missing required fields"
}
```

User not found:
```
{
  "error": "User does not exist"
}
```

### **Server Error Response (500)**
```
{
  "error": "Internal server error <details>"
}
```

---

## **Notes & Considerations**
- `type` filtering relies on nested `user` relation lookup.
- `date` is generated using NextAuth's `now()` function.
- Ensure Prisma schema includes relations: `listings` → `user`.

---

If you want additional examples, schema diagrams, or extended documentation, feel free to ask!

