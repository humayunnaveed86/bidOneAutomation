# Discount Feature Plan

## Feature Requirement

Apply a 10% discount for any order where the subtotal is greater than NZD $100.

# Business Value and Customer Benefits

This feature is not only a pricing change, but also a customer engagement and revenue growth opportunity.

# Clarifying Questions

Before implementation, I would clarify the following with Product Owner and Developers considering the Shift-left approch.

## Business Rules

1. Does the discount apply only when subtotal is strictly greater than NZD $100?
   - Example:
     - $100.00 → No discount
     - $100.01 → Discount applies

2. Is the discount calculated before or after:
   - Taxes
   - Shipping charges
   - Additional fees

3. Can this discount be combined with:
   - Coupon codes
   - Promotional campaigns
   - Loyalty rewards

4. Should the discount apply to:
   - All products
   - Specific categories only
   - Excluded products

5. Should the discount be visible:
   - In cart
   - At checkout
   - On invoices/receipts
   - In order history

6. What rounding rule should be used?
   - Standard 2 decimal rounding
   - Currency-specific rounding

7. Should this rule be configurable in future?
   - Discount percentage
   - Minimum threshold amount

---

# API Changes

Based on the outcome, there would be change in mainly Add to Cart, order and checkout API.

# UI Changes

On UI level, there would display change on Cart, checkout and order confirmation UI pages.

# Data Model Changes

In Orders Table there will be columns such as discount_amount, discount% and discount_applied in db.

# Test Strategy

Following will be the main point I will be covering in the test strategy document. Which includes such as 

1- Functional Testing around the new feature including the testcase that I need to automate on the API and UI level. I will be developing the cases based on the boundary value analysis strategy.

2- Plan for performing the regression testing including the coverage of new feature. Push the changes in the pipeline.

3- Plan for non-functional testing - With the new change being introduce, there should not be any change in the respose time and the letency should meet as per the SLA.

4- Prepare the checklist to rollout the feature on the production behind the feature flag. This also include the rollback plan.

5- Plan for the monitoring and support after the change deployed on Production.


## Customer Benefit
Also, I want to highlite the importance of implementing the feature will benefits for better shopping experiance and encourages repeat usage.