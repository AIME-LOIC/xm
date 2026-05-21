# TODO - Swagger UI testing for XM Bakeries

- [x] Update `src/config/swagger.js` to include JWT bearer security scheme and correct swagger-javadoc options.

- [x] Add comprehensive `@swagger` blocks for every endpoint in:

  - [x] `src/routes/customerRoutes.js`
  - [x] `src/routes/orderRoutes.js`
  - [x] `src/routes/reportRoutes.js`

- [ ] (Optional but recommended) Add/upgrade `@swagger` blocks in:
  - [ ] `src/routes/authRoutes.js`
  - [ ] `src/routes/productRoutes.js`
- [ ] Ensure swagger UI shows `Authorize` button and all secured endpoints are testable.
- [x] Verify by running server and checking `GET /api/docs`.

