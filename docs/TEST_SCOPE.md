# Test Scope and Coverage

## Objective
Validate core customer-facing e-commerce journeys on SauceDemo using stable browser automation.

## In scope
- Login success and negative authentication cases
- Inventory rendering and product sorting
- Add/remove cart item
- Checkout required-field validation
- Checkout review and completion confirmation
- Logout

## Out of scope
- Customer profile editing (feature is not present in this demo application)
- Real payment, shipping, fulfilment, refunds, or order persistence
- Security penetration testing, load testing, and production testing
- Private APIs or administrative interfaces

## Test IDs
- AUTH-001: standard user login
- AUTH-002: invalid password
- AUTH-003: locked user
- AUTH-004: logout
- SHOP-001: complete simulated checkout
- SHOP-002: required checkout field validation
- SHOP-003: sort by price ascending
- CART-001: remove cart item

## Assumptions
The public demonstration app and published test account are available. Tests are run sequentially to minimize shared-state interference. Checkout data is synthetic.
