
# SauceDemo Checkout Test Plan

## Traceability Matrix

| Test Case ID | Title | Acceptance Criteria | Priority | Automation Candidate |
|--------------|-------|--------------------|----------|---------------------|
| AC1-01 | Cart displays added item | AC1 | High | Yes |
| AC1-02 | Cart displays multiple items | AC1 | High | Yes |
| AC1-03 | Cart shows correct product name | AC1 | High | Yes |
| AC1-04 | Cart shows correct price | AC1 | High | Yes |
| AC1-05 | Cart shows correct quantity | AC1 | High | Yes |
| AC1-06 | Cart updates after item removal | AC1 | Medium | Yes |
| AC1-07 | Cart updates after item addition | AC1 | Medium | Yes |
| AC1-08 | Cart persists after navigation | AC1 | Medium | Yes |
| AC1-09 | Cart empty state | AC1 | Medium | Yes |
| AC1-10 | Cart handles duplicate items | AC1 | Medium | Yes |
| AC1-11 | Cart UI layout | AC1 | Low | No |
| AC1-12 | Cart handles long product names | AC1 | Low | Yes |
| AC2-01 | Checkout info accepts valid data | AC2 | High | Yes |
| AC2-02 | Checkout info rejects empty fields | AC2 | High | Yes |
| AC2-03 | Checkout info rejects invalid zip | AC2 | High | Yes |
| AC2-04 | Checkout info trims whitespace | AC2 | Medium | Yes |
| AC2-05 | Checkout info handles long names | AC2 | Medium | Yes |
| AC2-06 | Checkout info persists after back | AC2 | Medium | Yes |
| AC2-07 | Checkout info UI layout | AC2 | Low | No |
| AC2-08 | Checkout info error message placement | AC2 | Medium | Yes |
| AC2-09 | Checkout info with special chars | AC2 | Medium | Yes |
| AC2-10 | Checkout info with numeric names | AC2 | Low | Yes |
| AC2-11 | Checkout info with symbols | AC2 | Low | Yes |
| AC2-12 | Checkout info navigation cancel | AC2 | Medium | Yes |
| AC3-01 | Overview shows correct items | AC3 | High | Yes |
| AC3-02 | Overview shows correct price | AC3 | High | Yes |
| AC3-03 | Overview shows correct tax | AC3 | High | Yes |
| AC3-04 | Overview shows correct total | AC3 | High | Yes |
| AC3-05 | Overview updates after cart change | AC3 | Medium | Yes |
| AC3-06 | Overview UI layout | AC3 | Low | No |
| AC3-07 | Overview handles long product names | AC3 | Low | Yes |
| AC3-08 | Overview handles zero quantity | AC3 | Medium | Yes |
| AC3-09 | Overview handles price rounding | AC3 | Medium | Yes |
| AC3-10 | Overview navigation back | AC3 | Medium | Yes |
| AC3-11 | Overview with multiple items | AC3 | High | Yes |
| AC3-12 | Overview with single item | AC3 | High | Yes |
| AC4-01 | Order completes successfully | AC4 | High | Yes |
| AC4-02 | Confirmation message displays | AC4 | High | Yes |
| AC4-03 | Order completion UI layout | AC4 | Low | No |
| AC4-04 | Order completion after double-click | AC4 | Medium | Yes |
| AC4-05 | Order completion after navigation | AC4 | Medium | Yes |
| AC4-06 | Order completion with multiple items | AC4 | High | Yes |
| AC4-07 | Order completion with single item | AC4 | High | Yes |
| AC4-08 | Order completion with long names | AC4 | Low | Yes |
| AC4-09 | Order completion with special chars | AC4 | Low | Yes |
| AC4-10 | Order completion with empty cart | AC4 | Medium | No |
| AC4-11 | Order completion with session timeout | AC4 | Medium | No |
| AC4-12 | Order completion after error recovery | AC4 | Medium | Yes |
| AC5-01 | Error on empty first name | AC5 | High | Yes |
| AC5-02 | Error on empty last name | AC5 | High | Yes |
| AC5-03 | Error on empty zip code | AC5 | High | Yes |
| AC5-04 | Error on all fields empty | AC5 | High | Yes |
| AC5-05 | Error on invalid zip code | AC5 | High | Yes |
| AC5-06 | Error message placement | AC5 | Medium | Yes |
| AC5-07 | Error message disappears on fix | AC5 | Medium | Yes |
| AC5-08 | Error on whitespace input | AC5 | Medium | Yes |
| AC5-09 | Error on special chars | AC5 | Medium | Yes |
| AC5-10 | Error on numeric names | AC5 | Low | Yes |
| AC5-11 | Error on symbols | AC5 | Low | Yes |
| AC5-12 | Error on navigation away | AC5 | Medium | Yes |

## Test Cases

### AC1: Cart Review

#### Positive Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC1-01 | Cart displays added item | High | User logged in, product available | 1 product | Add product to cart, go to cart | Product appears in cart | Yes |
| AC1-02 | Cart displays multiple items | High | User logged in, products available | 2+ products | Add multiple products, go to cart | All products appear in cart | Yes |
| AC1-03 | Cart shows correct product name | High | User logged in, product available | Product with unique name | Add product, go to cart | Product name matches | Yes |
| AC1-04 | Cart shows correct price | High | User logged in, product available | Product with known price | Add product, go to cart | Price matches | Yes |
| AC1-05 | Cart shows correct quantity | High | User logged in, product available | 2 of same product | Add product twice, go to cart | Quantity is 2 | Yes |
| AC1-10 | Cart handles duplicate items | Medium | User logged in, product available | Add same product twice | Add product twice, go to cart | Quantity increases, no duplicate rows | Yes |

#### Negative/Boundary/Edge/Other Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC1-06 | Cart updates after item removal | Medium | Product in cart | 1 product | Remove product from cart | Product removed from cart | Yes |
| AC1-07 | Cart updates after item addition | Medium | Product in cart | Add another product | Add product, go to cart | New product appears | Yes |
| AC1-08 | Cart persists after navigation | Medium | Product in cart | 1 product | Navigate away and back to cart | Cart still shows product | Yes |
| AC1-09 | Cart empty state | Medium | Cart is empty | None | Go to cart | Cart shows empty message | Yes |
| AC1-11 | Cart UI layout | Low | Any | Any | Go to cart | UI is consistent | No |
| AC1-12 | Cart handles long product names | Low | Product with long name | Long name product | Add product, go to cart | Name displays correctly | Yes |

### AC2: Checkout Information Entry

#### Positive Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC2-01 | Checkout info accepts valid data | High | Product in cart | Valid first, last, zip | Enter info, continue | Proceeds to overview | Yes |

#### Negative/Boundary/Validation/Other Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC2-02 | Checkout info rejects empty fields | High | Product in cart | Empty fields | Leave fields blank, continue | Error shown | Yes |
| AC2-03 | Checkout info rejects invalid zip | High | Product in cart | Invalid zip | Enter invalid zip, continue | Error shown | Yes |
| AC2-04 | Checkout info trims whitespace | Medium | Product in cart | Whitespace in fields | Enter spaces, continue | Whitespace trimmed, proceeds or error | Yes |
| AC2-05 | Checkout info handles long names | Medium | Product in cart | Long names | Enter long names, continue | Proceeds or error | Yes |
| AC2-06 | Checkout info persists after back | Medium | Product in cart | Valid info | Enter info, go back, return | Info persists | Yes |
| AC2-07 | Checkout info UI layout | Low | Product in cart | Any | Go to checkout info | UI is consistent | No |
| AC2-08 | Checkout info error message placement | Medium | Product in cart | Invalid info | Enter invalid, continue | Error message placement correct | Yes |
| AC2-09 | Checkout info with special chars | Medium | Product in cart | Special chars | Enter special chars, continue | Error or proceeds | Yes |
| AC2-10 | Checkout info with numeric names | Low | Product in cart | Numeric names | Enter numbers, continue | Error or proceeds | Yes |
| AC2-11 | Checkout info with symbols | Low | Product in cart | Symbols | Enter symbols, continue | Error or proceeds | Yes |
| AC2-12 | Checkout info navigation cancel | Medium | Product in cart | Valid info | Start checkout, cancel | Returns to cart | Yes |

### AC3: Order Overview

#### Positive Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC3-01 | Overview shows correct items | High | Checkout info entered | Cart items | Proceed to overview | Items match cart | Yes |
| AC3-02 | Overview shows correct price | High | Checkout info entered | Cart items | Proceed to overview | Price matches cart | Yes |
| AC3-03 | Overview shows correct tax | High | Checkout info entered | Cart items | Proceed to overview | Tax is correct | Yes |
| AC3-04 | Overview shows correct total | High | Checkout info entered | Cart items | Proceed to overview | Total is correct | Yes |
| AC3-11 | Overview with multiple items | High | Checkout info entered | Multiple items | Proceed to overview | All items listed | Yes |
| AC3-12 | Overview with single item | High | Checkout info entered | Single item | Proceed to overview | Item listed | Yes |

#### Negative/Boundary/Edge/Other Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC3-05 | Overview updates after cart change | Medium | Cart changed | Cart items | Change cart, proceed to overview | Overview updates | Yes |
| AC3-06 | Overview UI layout | Low | Any | Any | Go to overview | UI is consistent | No |
| AC3-07 | Overview handles long product names | Low | Long name items | Long name items | Proceed to overview | Names display correctly | Yes |
| AC3-08 | Overview handles zero quantity | Medium | Zero quantity | Remove all, proceed | Overview empty or error | Yes |
| AC3-09 | Overview handles price rounding | Medium | Items with decimals | Decimal prices | Proceed to overview | Totals round correctly | Yes |
| AC3-10 | Overview navigation back | Medium | Any | Any | Go to overview, back, return | State persists | Yes |

### AC4: Order Completion

#### Positive Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC4-01 | Order completes successfully | High | On overview page | Valid order | Click finish | Order completes | Yes |
| AC4-02 | Confirmation message displays | High | Order completed | Valid order | Complete order | Confirmation shown | Yes |
| AC4-06 | Order completion with multiple items | High | On overview page | Multiple items | Click finish | Order completes | Yes |
| AC4-07 | Order completion with single item | High | On overview page | Single item | Click finish | Order completes | Yes |

#### Negative/Boundary/Edge/Other Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC4-03 | Order completion UI layout | Low | Any | Any | Complete order | UI is consistent | No |
| AC4-04 | Order completion after double-click | Medium | On overview page | Valid order | Double-click finish | Order completes once | Yes |
| AC4-05 | Order completion after navigation | Medium | On overview page | Valid order | Navigate away, return, finish | Order completes | Yes |
| AC4-08 | Order completion with long names | Low | On overview page | Long names | Click finish | Order completes | Yes |
| AC4-09 | Order completion with special chars | Low | On overview page | Special chars | Click finish | Order completes | Yes |
| AC4-10 | Order completion with empty cart | Medium | Empty cart | None | Try to finish | Error or no-op | No |
| AC4-11 | Order completion with session timeout | Medium | Session expired | Any | Try to finish | Error or login required | No |
| AC4-12 | Order completion after error recovery | Medium | Error occurred | Any | Recover, finish | Order completes | Yes |

### AC5: Error Handling

#### Validation/Negative/Edge Scenarios
| Test Case ID | Title | Priority | Preconditions | Test Data | Steps | Expected Result | Automation Candidate |
|--------------|-------|----------|--------------|-----------|-------|-----------------|---------------------|
| AC5-01 | Error on empty first name | High | On checkout info | Empty first name | Leave blank, continue | Error shown | Yes |
| AC5-02 | Error on empty last name | High | On checkout info | Empty last name | Leave blank, continue | Error shown | Yes |
| AC5-03 | Error on empty zip code | High | On checkout info | Empty zip | Leave blank, continue | Error shown | Yes |
| AC5-04 | Error on all fields empty | High | On checkout info | All empty | Leave all blank, continue | Error shown | Yes |
| AC5-05 | Error on invalid zip code | High | On checkout info | Invalid zip | Enter invalid, continue | Error shown | Yes |
| AC5-06 | Error message placement | Medium | On checkout info | Invalid data | Enter invalid, continue | Error placement correct | Yes |
| AC5-07 | Error message disappears on fix | Medium | On checkout info | Invalid then valid | Cause error, fix, continue | Error disappears | Yes |
| AC5-08 | Error on whitespace input | Medium | On checkout info | Spaces only | Enter spaces, continue | Error shown | Yes |
| AC5-09 | Error on special chars | Medium | On checkout info | Special chars | Enter special chars, continue | Error shown | Yes |
| AC5-10 | Error on numeric names | Low | On checkout info | Numeric names | Enter numbers, continue | Error shown | Yes |
| AC5-11 | Error on symbols | Low | On checkout info | Symbols | Enter symbols, continue | Error shown | Yes |
| AC5-12 | Error on navigation away | Medium | On checkout info | Any | Start checkout, navigate away | Error or state persists | Yes |
