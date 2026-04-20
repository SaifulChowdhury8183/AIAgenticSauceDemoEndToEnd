End-To-End Workflow with Natural Language

Workflow Overview

I want you to execute a complete QA workflow for the SauceDemo checkout process.
I want you to first focus on generating a very large and complete test inventory from the user story before starting automation.
I want maximum possible test coverage for AC1, AC2, AC3, AC4, and AC5.
I want you to avoid generating only a few happy-path test cases.
I need broad coverage across positive, negative, validation, boundary, edge, navigation, usability, and regression scenarios.
I want traceability from user story to test plan, from test plan to automation, and from automation to report.
I want Playwright MCP, Playwright agents, and GitHub MCP to be used where applicable.
I want the browser to run in headed mode.
I want assertions at every important validation point.
I want screenshots to be captured automatically on failure.
I want failed tests to be analyzed, fixed, and rerun until stable results are achieved.

Step1: Read User Story

Prompt

I want you to read the user story from .github/user-stories/SCRUM-101-ecommerce-checkout.md.
I want you to parse the full file content carefully.
I want you to identify the business objective.
I want you to identify all functional modules including login, inventory, cart, checkout information, checkout overview, and order completion.
I want you to extract all acceptance criteria and map them clearly to AC1, AC2, AC3, AC4, and AC5.
I want you to identify all explicit requirements and all implied requirements.
I want you to identify positive flows, negative flows, alternate flows, invalid data flows, incomplete data flows, and navigation-related flows.
I want you to identify all edge cases, UI validations, and user behavior risks.
I want you to identify what can be validated manually and what can be automated.
I want you to produce a structured requirement summary for test design.

Expected Output

I expect a structured summary of the user story.
I expect a list of functional modules.
I expect a list of all acceptance criteria.
I expect a list of explicit and implied requirements.
I expect a mapped end-to-end user journey.
I expect a list of high-risk areas and edge cases.

Step2: Create Test Plan

Prompt

I want you to create a detailed test plan based on the user story.
I want you to generate the maximum possible number of meaningful test cases for AC1, AC2, AC3, AC4, and AC5.
I do not want only a few sample scenarios.
I want complete functional coverage.
I want you to generate test cases under these categories for each acceptance criterion:
Positive scenarios.
Negative scenarios.
Boundary scenarios.
Validation scenarios.
UI behavior scenarios.
Navigation scenarios.
Data entry scenarios.
Usability scenarios.
Error handling scenarios.
Session and state-related scenarios.
Regression scenarios.
Edge cases.

I want every test case to include:
Test Case ID.
Test Case Title.
Mapped Acceptance Criterion.
Priority.
Preconditions.
Test Data.
Detailed Steps.
Expected Result.
Automation Candidate as Yes or No.

I want you to ensure coverage of at least:
Cart item presence and accuracy checks.
Single item and multiple item checkout.
Different product combinations.
Mandatory field validation.
Empty field validation.
Invalid character input.
Whitespace input handling.
Length validation where applicable.
Back navigation and cancel navigation behavior.
Cart persistence across pages.
Price and tax verification.
Overview accuracy.
Finish order behavior.
Double-click or repeat-click behavior where applicable.
Confirmation message validation.
Error message validation and placement.
Visual/UI consistency checks relevant to flow.
Any realistic edge case supported by the application.

I want you to group test cases by AC1, AC2, AC3, AC4, and AC5.
I want you to create a traceability matrix mapping user story requirements to test cases.
I want you to clearly separate manual-only tests from automation candidates.
I want you to save the document as specs/sauceDemo-Checkout-test-plan.md.

Expected Output

I expect a detailed test plan.
I expect a large and structured test case inventory.
I expect test cases grouped by acceptance criterion.
I expect manual and automation candidates to be identified.
I expect a traceability matrix.
I expect the file saved as specs/sauceDemo-Checkout-test-plan.md.

Step3: Perform Exploratory Testing

Prompt

I want you to read from specs/sauceDemo-Checkout-test-plan.md.
I want you to perform exploratory testing based on the high-priority and high-risk scenarios from the test plan.
I want you to validate the checkout flow manually in headed browser mode.
I want you to record observations for behavior, navigation, validations, and usability.
I want you to identify defects, inconsistencies, unclear messages, or confusing transitions.
I want you to capture findings in a structured exploratory result section.

Expected Output

I expect a summary of exploratory scenarios executed.
I expect manual findings and observations.
I expect a defect list if issues are found.
I expect usability and behavior notes.

Step4: Generate Automation Scripts

Prompt

I want you to generate automation scripts for the strongest automation candidates from specs/sauceDemo-Checkout-test-plan.md.
I want you to prioritize high-value regression scenarios and critical checkout validations.
I want you to use Playwright with JavaScript.
I want you to use a maintainable structure with reusable helpers or page objects where appropriate.
I want assertions for page title, element visibility, text validation, cart content, checkout form behavior, overview data, and completion confirmation.
I want automatic screenshot capture on failure.
I want clean logs and readable test names.
I want scripts saved under tests/sauce-demo-checkout/.

Expected Output

I expect automation scripts generated successfully.
I expect assertions included in each important validation.
I expect screenshot-on-failure logic included.
I expect scripts saved under tests/sauce-demo-checkout/.

Step5: Execute and Heal Automation Tests

Prompt

I want you to run the saved tests automatically in headed mode with browser visible.
I want you to capture pass and fail status for every automated test.
I want you to take screenshots for failed tests.
I want you to analyze the failure reason.
I want you to fix unstable selectors, timing issues, or navigation issues where possible.
I want you to rerun tests after healing.
I want you to continue until tests are stable or clearly report any blocker that cannot be fixed automatically.

Expected Output

I expect execution results with pass and fail status.
I expect screenshots for failures.
I expect healing actions documented.
I expect rerun results after fixes.
I expect stable automated execution where possible.

Step6: Create Test Report

Prompt

I want you to create a detailed report from the complete workflow.
I want you to compile results from user story analysis, test plan creation, exploratory testing, automation generation, automated execution, and healing.
I want you to include:
Executive Summary.
Requirement Coverage Summary.
Manual Exploratory Test Results.
Automated Test Results.
Pass and Fail Summary.
Defect Log.
Failure Screenshot References.
Healing Actions Taken.
Test Coverage Analysis.
Gaps and Limitations.
Summary and Recommendations.

I want the report saved as test-results/SCRUM-101-checkout-test-report.md.
I want any failure screenshots referenced from the automation output folder.

Expected Output

I expect a structured test report.
I expect all sections properly included.
I expect screenshot references for failed tests.
I expect the file saved as test-results/SCRUM-101-checkout-test-report.md.

Step7: Commit to Git Repository

Prompt

I want you to initialize Git if needed.
I want you to add all generated files.
I want you to verify folder structure and file paths.
I want you to write meaningful commit messages.
I want you to commit the user story analysis, detailed test plan, exploratory results, automation scripts, screenshots, and final report.
I want you to push changes using GitHub MCP.
I want you to use this repository URL only:
https://github.com/SaifulChowdhury8183/AIAgenticSauceDemoEndToEnd.git
I want you to provide a final summary of what was created, executed, fixed, and committed.

Expected Output

I expect all files committed successfully.
I expect repository updated.
I expect a final summary of artifacts and results.

Complete Workflow Execution Single Combined Prompt

I want you to read the user story from .github/user-stories/SCRUM-101-ecommerce-checkout.md.
I want you to extract all requirements and acceptance criteria.
I want you to create a very detailed test plan with the maximum possible meaningful test cases for AC1, AC2, AC3, AC4, and AC5.
I want test cases grouped by acceptance criterion and by category such as positive, negative, boundary, validation, navigation, usability, regression, and edge cases.
I want every test case to include test case ID, title, mapped AC, priority, preconditions, test data, detailed steps, expected result, and automation candidate.
I want you to save the test plan as specs/sauceDemo-Checkout-test-plan.md.
I want you to perform exploratory testing based on the test plan.
I want you to generate Playwright automation scripts for strong automation candidates under tests/sauce-demo-checkout/.
I want assertions at every key step.
I want screenshots on failure.
I want the tests to run automatically in headed mode.
I want failed tests to be analyzed, healed, and rerun.
I want you to create a final report at test-results/SCRUM-101-checkout-test-report.md.
I want you to commit and push all artifacts to https://github.com/SaifulChowdhury8183/AIAgenticSauceDemoEndToEnd.git

To get even more test cases, add one extra hard rule like this near Step2:

“I want at least 12 to 20 test cases for each acceptance criterion, unless the application behavior makes some scenarios impossible. If any scenario is not feasible, explain why instead of skipping silently.”

That single line usually increases output a lot.